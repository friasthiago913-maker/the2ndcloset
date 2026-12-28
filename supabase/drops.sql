-- Ejecutar en Supabase → SQL Editor. Agrega el número de drop y lo completa para las
-- prendas ya cargadas, según la fecha en que se publicaron en Instagram (2026).
-- No borra nada y se puede correr más de una vez.

alter table products add column if not exists drop_number integer;

-- Drop 1: 14/8 (#drop1), más lo suelto del 18/8 y 26/8
update products set drop_number = 1 where id in (
  '48d19442-49ef-4c76-9ed4-4f977756b830',
  'a67c057a-19c4-4464-90e1-26e7143de980',
  '19de3ceb-a280-47bc-82af-9bd6ca597a07',
  'd8d8920d-7ac3-49d0-b651-70575ad4853a',
  '83d36176-3001-4231-8283-651cdbf72fd8',
  '3c817571-5775-4e47-9d21-5f14347dea34',
  '65b4cff2-3a87-4136-96f5-2877c784ab18',
  'a457721a-1194-4005-a033-eda8bb288eb7',
  'a3d06e64-2add-4237-afc0-2289771b9bbc',
  '67b296a5-c340-4455-9a6e-a225ba504371',
  'db616108-0f27-4d76-960a-4813007aa571',
  '997f27a2-3253-4b94-8b57-33710bd1e6db',
  'ecd0ca4e-62fa-4414-b2ef-84d960cafa22',
  'd7cd1e34-636a-43ae-bdda-9ee19b554de8',
  'b13ffc0c-d67c-510a-bf1d-c9a9d02278c7',
  '4f37ae59-14ef-5599-9527-73fce0679de1',
  '31e4e06e-edac-52ac-a2e8-18b69444ba8b',
  '4159ac3d-7440-5a3c-a8b4-2c3c53579309'
);

-- Drop 2: 3/9 (#drop2)
update products set drop_number = 2 where id in (
  'e0a5a33f-e5c7-5632-8b96-d131b86f7411',
  '22961428-9252-5082-8e3f-a2eb2bf1edc6',
  'd842e46c-0c60-5c33-b51b-e7c632f10954',
  'f3946c68-fbb9-53a8-be8e-ab270f13bb9a',
  'f849aa0a-87fc-5172-8224-b8f5a853b7b8',
  '399aff12-ac4b-5eaf-a3c5-fbd58ee8b8ed',
  '0cc8e490-5acd-55b5-b587-5bf6577c73a7',
  '7e6120bb-0a3f-548b-828b-b2e3671a6981',
  'af23947f-774e-5fc1-8d25-f36224866ec1',
  '9a1d0590-ba4a-5e13-a01b-f42bc414e680',
  '034487f2-f869-5ee1-9988-7005adb60dcb',
  '17350553-995e-509a-afd5-dbd982d413f2',
  'd433608a-96ec-58de-8491-0ac2a30c16f0'
);

-- Drop 3: 12/9
update products set drop_number = 3 where id in (
  '3b8a0aaa-06ca-422b-abe6-44d7d5320d98',
  '2ec41b97-b2d1-5adc-ab5d-9b5109f9a332',
  'cc39a104-480d-5f3e-964c-fb80153e3cde',
  '7751d6a3-73bc-5182-b333-9cd14a744c7b',
  'd5d4e7fe-c6b8-5cc9-bfe7-c4bd5e76b16b',
  'bd5c67d5-449e-567a-aeb9-2249f832d3e4',
  'b185d542-d198-5e12-8347-f9dea4902bf4',
  'd7cc59da-d50f-5437-b5d7-2ab5d9171003',
  '71646b07-508c-598f-af92-d66fbe76c163',
  '2df9ef85-0f18-5e87-8002-068e9419d6e7',
  '35c4a36c-d768-5af5-9e93-00d00bc15973',
  '7365a3b7-0c52-5482-9b86-ea1a1a618489',
  '4d0818c0-8969-5a38-bc06-df24cd5e297a'
);

-- Drop 4: 1/10 (#drop4)
update products set drop_number = 4 where id in (
  '563ef806-5b1b-4563-a9c5-5c60f5c388e1',
  'e75bb097-8661-5fc7-9f4d-4476032125cd',
  '993d75f4-6566-5903-a270-ec65a0bd0cf0',
  '73a299eb-83e9-51b2-afdc-ab4485ccbffb',
  'a6fe98d7-fab8-563d-b135-f4584eb609a5',
  '204cae44-9c05-5d9e-a027-e4cf07810825',
  'c0abfe93-441a-5cc6-ad1e-0fae60e57aa0',
  'a3fc390e-3a03-508d-af98-0b381460ada1',
  '82076229-7f4a-51b3-b24b-bda2cae2afdc',
  'ff61fc9b-544f-5545-9ac6-3056c590d6fc'
);

-- Drop 5: 21/11
update products set drop_number = 5 where id in (
  'f2b23380-2e64-50bb-a794-62cad196853e',
  '9e6627ce-78bd-5646-9fa3-1ace56240c18',
  'eeea9428-3548-55e5-8bb7-f11d2e2291c9',
  '153942fe-43ed-5824-9814-e7a3e7a8a080',
  'e9da719f-d56a-5ad2-8541-fba0b56a6186',
  'dca074e8-c2fa-5b14-883d-b70f98c3a673',
  '4cbf7dcb-1c9f-5fb1-a83f-3acc0895fcff',
  '940ad16a-362f-5cd1-b838-f372506212b0'
);

-- Drop 6: 3/12
update products set drop_number = 6 where id in (
  '180f35cb-12ab-58ba-808d-aad6f2cb2840',
  '6cd4fa15-e484-52eb-af96-8bb7863456c6',
  '8770f8d4-9bae-5f05-92f0-d9dc1d487888',
  '9ff20f0b-4bc5-5379-9d24-033d05da9564',
  'a077f3a4-bd3b-589d-b45e-bca9e70bb8b9',
  'd024c9ce-f6de-55f8-acad-55ab81d80fc2',
  'fbb0ddae-a675-5b74-82fe-e8be53f75d98',
  '12f1e469-fc39-55eb-a816-36a6c4893419',
  '69b6f4f9-e597-520f-abfa-ab9f9a771acf',
  'aac7ea17-a97c-5204-9db5-1c59e5653c15',
  '298e5a97-3614-5331-84c1-6ec0dce8dec8',
  'f058b9e8-ff55-5661-9228-2b3e91a8acb6',
  '911ba2c1-c9fd-582c-9ac4-a4ecaaa7bc64',
  'afa16bb2-16cc-531c-82b3-8a23252abfb8',
  'fc77ce7f-80e7-533f-bc4d-ef0a9add14b3',
  '4542d0c0-3921-5b8a-8972-673439a22448',
  'b5aedf30-9842-5edd-a4d4-c88325d45e26',
  'f8d500ad-6b04-5a50-9e6c-a8c708dba099',
  'cd9a089b-f0a2-5a1c-9a16-023e4a42320e',
  '5bea6227-ac12-5e9d-9065-9933e870e45d'
);

-- Control: cuántas prendas quedaron en cada drop
select drop_number, count(*) as prendas from products group by drop_number order by drop_number;
