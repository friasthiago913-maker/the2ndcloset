// Carga prendas directo a Supabase usando la service_role key (evita el panel /admin.html).
// Uso:
//   1) Poné SUPABASE_SERVICE_KEY en .env.local (nunca en este archivo, nunca en git).
//   2) Escribí las prendas en scripts/products-to-add.json (ver products-to-add.example.json).
//   3) node scripts/load-products.mjs --revisar   controla los datos y las fotos, no sube nada
//   4) node scripts/load-products.mjs --prueba    sube solo las prendas con "prueba": true
//   5) node scripts/load-products.mjs             sube el resto
//
// Sube las imágenes locales indicadas a Storage y después inserta las filas en `products`.
// Las prendas con "id" (un UUID fijo) no se repiten: si ya están en la base, se saltean.
// Si la carga se corta, alcanza con volver a correr el mismo comando.

import { readFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const CATEGORIES = ["buzos", "pantalones", "gorras", "remeras", "camperas", "polleras"];
const args = process.argv.slice(2);
const unknownArg = args.find(a => a !== "--revisar" && a !== "--prueba");
if(unknownArg){
  console.error(`No conozco la opción "${unknownArg}". Las que hay son --revisar y --prueba.`);
  process.exit(1);
}
const onlyCheck = args.includes("--revisar");
const onlyTest = args.includes("--prueba");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function loadEnvLocal(){
  const envPath = path.join(root, ".env.local");
  if(!existsSync(envPath)) return;
  for(const line of readFileSync(envPath, "utf8").split("\n")){
    const trimmed = line.trim();
    if(!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if(eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if(!(key in process.env)) process.env[key] = value;
  }
}
loadEnvLocal();

// Lee SUPABASE_URL desde config.js para no tener que repetirlo en .env.local
const configSrc = readFileSync(path.join(root, "config.js"), "utf8");
const SUPABASE_URL = configSrc.match(/SUPABASE_URL\s*=\s*"([^"]+)"/)?.[1];
const SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

if(!SUPABASE_URL){
  console.error("No encontré SUPABASE_URL en config.js.");
  process.exit(1);
}
if(!SERVICE_KEY && !onlyCheck){
  console.error("Falta SUPABASE_SERVICE_KEY en .env.local");
  process.exit(1);
}

const dataPath = path.join(root, "scripts", "products-to-add.json");
if(!existsSync(dataPath)){
  console.error("No existe scripts/products-to-add.json (mirá products-to-add.example.json).");
  process.exit(1);
}
const allItems = JSON.parse(readFileSync(dataPath, "utf8"));
const items = onlyTest ? allItems.filter(item => item.prueba) : allItems;

function resolveImage(localPath){
  return path.isAbsolute(localPath) ? localPath : path.join(root, localPath);
}

function findProblems(list){
  const problems = [];
  const ids = new Set();
  for(const item of list){
    const label = item.name || "(prenda sin nombre)";
    if(!item.name) problems.push(`${label}: falta el nombre`);
    if(!CATEGORIES.includes(item.category)) problems.push(`${label}: categoría inválida "${item.category}"`);
    if(!Number.isInteger(item.price) || item.price < 0) problems.push(`${label}: precio inválido "${item.price}"`);
    if(!item.sold && item.price === 0) problems.push(`${label}: está disponible pero no tiene precio`);
    if(item.id && ids.has(item.id)) problems.push(`${label}: id repetido`);
    ids.add(item.id);
    for(const image of item.images || []){
      if(!existsSync(resolveImage(image))) problems.push(`${label}: no encuentro la foto ${image}`);
    }
  }
  return problems;
}

const problems = findProblems(items);
if(problems.length){
  console.error(`No subí nada. Hay ${problems.length} problema(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
if(items.length === 0){
  console.error("No hay prendas para cargar.");
  process.exit(1);
}
if(onlyCheck){
  const sold = items.filter(item => item.sold).length;
  const photos = items.reduce((sum, item) => sum + (item.images || []).length, 0);
  console.log(`Todo en orden: ${items.length} prendas (${items.length - sold} disponibles, ${sold} vendidas) y ${photos} fotos. No subí nada.`);
  process.exit(0);
}

const headers = {
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`
};

async function getProducts(query){
  const res = await fetch(`${SUPABASE_URL}/rest/v1/products?${query}`, { headers });
  if(!res.ok){
    throw new Error(`No pude leer la base: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

async function nextSortOrder(){
  const rows = await getProducts("select=sort_order&order=sort_order.desc&limit=1");
  return (rows[0]?.sort_order || 0) + 1;
}

function guessContentType(file){
  const ext = path.extname(file).toLowerCase();
  if(ext === ".png") return "image/png";
  if(ext === ".webp") return "image/webp";
  return "image/jpeg";
}

// Con itemId la ruta es siempre la misma, así un reintento pisa la foto en vez de duplicarla.
async function uploadImage(localPath, itemId, position){
  const absolute = resolveImage(localPath);
  const bytes = readFileSync(absolute);
  const objectPath = itemId
    ? `products/${itemId}-${position}${path.extname(absolute).toLowerCase()}`
    : `products/${crypto.randomUUID()}-${path.basename(absolute)}`;
  const res = await fetch(`${SUPABASE_URL}/storage/v1/object/product-images/${objectPath}`, {
    method: "POST",
    headers: { ...headers, "Content-Type": guessContentType(absolute), "x-upsert": "true" },
    body: bytes
  });
  if(!res.ok){
    throw new Error(`Error subiendo ${localPath}: ${res.status} ${await res.text()}`);
  }
  return `${SUPABASE_URL}/storage/v1/object/public/product-images/${objectPath}`;
}

async function insertProduct(product, sortOrder){
  const res = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify({ ...product, sort_order: sortOrder })
  });
  if(!res.ok){
    throw new Error(`Error insertando "${product.name}": ${res.status} ${await res.text()}`);
  }
  return res.json();
}

const existingIds = new Set((await getProducts("select=id")).map(row => row.id));
let sortOrder = await nextSortOrder();
let loaded = 0;
let skipped = 0;

for(const item of items){
  if(item.id && existingIds.has(item.id)){
    console.log(`- Ya estaba: ${item.name}`);
    skipped++;
    continue;
  }
  console.log(`Subiendo fotos de "${item.name}"...`);
  const images = [];
  for(const [i, localImage] of (item.images || []).entries()){
    images.push(await uploadImage(localImage, item.id, i + 1));
  }
  const product = {
    ...(item.id ? { id: item.id } : {}),
    name: item.name,
    category: item.category,
    price: item.price,
    condition: item.condition || "10/10",
    details: item.details || "",
    sold: !!item.sold,
    images
  };
  await insertProduct(product, item.sort_order ?? sortOrder++);
  loaded++;
  console.log(`✓ Cargada: ${item.name}`);
}

console.log(`Listo. ${loaded} prenda(s) cargada(s), ${skipped} ya estaba(n).`);
