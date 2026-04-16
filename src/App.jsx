import { useState, useMemo, useEffect, useRef } from "react";

const RAW_MATERIALS = [
  {n:"Sole Plate complete New pop 750w, Pop plus",u:"Pcs.",q:1,s:420,p:{"Iron Popular Plus 750w":1,"Iron New Popular 750w":1}},
  {n:"Sole Plate complete Pop 1000w, New Pop 1000w",u:"Pcs.",q:1,s:680,p:{"Iron Popular 1000w":1,"Iron New Popular 1000w":1}},
  {n:"Sole Plate complete DHX9G, Kratos",u:"Pcs.",q:1,s:115,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Sole Plate complete DX2 Black / Grey",u:"Pcs.",q:1,s:390,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Sole Plate Complete DX6",u:"Pcs.",q:1,s:0,p:{"Iron DX6":1}},
  {n:"Thermostat Pop,New Pop,DX2,Pop plus,DX6",u:"Pcs.",q:1,s:1250,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"Thermostat DHX9,Kratos",u:"Pcs.",q:1,s:340,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Thermal Fuse 4*4 B Pop,New Pop,Pop plus,DX2",u:"Pcs.",q:1,s:870,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Payal L/w Nexa":1}},
  {n:"Thermal Fuse 4*5 DHX9/ Kratos",u:"Pcs.",q:1,s:210,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Thermal Fuse 4*5 R DX6",u:"Pcs.",q:1,s:85,p:{"Iron DX6":1}},
  {n:"Neon Indicator 65mm Pop/Pop plus/ new pop",u:"Pcs.",q:1,s:920,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Payal L/w Nexa":1}},
  {n:"Neon Indicator DHX9G/Kratos",u:"Pcs.",q:1,s:175,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Neon Indicator 90mm DX2/Dx6",u:"Pcs.",q:1,s:60,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"CI weight Gutka Dhx9, Kratos",u:"Pcs.",q:1,s:290,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"MS Cover Electroplated Pop,New Pop,Pop Plus",u:"Pcs.",q:1,s:730,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"MS Cover Electroplated DHX9G,Kratos",u:"Pcs.",q:1,s:145,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"MS Cover Electroplated DX2",u:"Pcs.",q:1,s:0,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"SS Terminal Cover Pop,New Pop,Pop plus",u:"Pcs.",q:1,s:560,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Payal L/w Nexa":1}},
  {n:"Terminal cover DHX9G",u:"Pcs.",q:1,s:95,p:{"Iron DHX9G":1}},
  {n:"Middle/Deco Name Plate Dhx9 G",u:"Pcs.",q:1,s:200,p:{"Iron DHX9G":1}},
  {n:"Self adhesive dial sticker DHX9G",u:"Pcs.",q:1,s:315,p:{"Iron DHX9G":1}},
  {n:"Rating Label 53*23 DHX9G,DX6",u:"Pcs.",q:1,s:480,p:{"Iron DHX9G":1,"Iron DX6":1}},
  {n:"Rating Label 40*20 Popular,new pop, pop plus",u:"Pcs.",q:1,s:1100,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Rating Label DX2 (62.5*17)",u:"Pcs.",q:1,s:0,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Mica Block/Terminal Conn Ass Dhx9, Kratos",u:"Pcs.",q:1,s:265,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Handle Body Popular 1000w",u:"Pcs.",q:1,s:540,p:{"Iron Popular 1000w":1}},
  {n:"Nalki/Swivel Cord Pop 1000w White",u:"Pcs.",q:1,s:680,p:{"Iron Popular 1000w":1}},
  {n:"Neon Cover/Glass Popular 1000w",u:"Pcs.",q:1,s:820,p:{"Iron Popular 1000w":1}},
  {n:"Back Cover Popular 1000w",u:"Pcs.",q:1,s:470,p:{"Iron Popular 1000w":1}},
  {n:"Knob Popular 1000w White",u:"Pcs.",q:1,s:930,p:{"Iron Popular 1000w":1}},
  {n:"Heatbarrier/PBT Popular 1000w,Pop Plus",u:"Pcs.",q:1,s:340,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1}},
  {n:"Handle Body Popular Plus",u:"Pcs.",q:1,s:275,p:{"Iron Popular Plus 750w":1}},
  {n:"Back Cover Popular Plus",u:"Pcs.",q:1,s:190,p:{"Iron Popular Plus 750w":1}},
  {n:"Neon Cover/Glass Popular Plus",u:"Pcs.",q:1,s:410,p:{"Iron Popular Plus 750w":1}},
  {n:"Knob Popular Plus",u:"Pcs.",q:1,s:385,p:{"Iron Popular Plus 750w":1}},
  {n:"Handle Body New Popular Iron 750w/1000w",u:"Pcs.",q:1,s:620,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"handle Top New Popular Iron 750w/1000w",u:"Pcs.",q:1,s:550,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Nalki/swivel Cord New Pop Iron 750W/1000W",u:"Pcs.",q:1,s:700,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Neon Cover/Glass New Pop Iron 750W/1000W",u:"Pcs.",q:1,s:0,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Back Cover New Popular Iron 750/1000w",u:"Pcs.",q:1,s:490,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Knob New Popular Iron 750w/1000w",u:"Pcs.",q:1,s:760,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Heatbarrier/PBT New Popular 750w/1000w",u:"Pcs.",q:1,s:300,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Handle DHX9G",u:"Pcs.",q:1,s:180,p:{"Iron DHX9G":1}},
  {n:"Cord Swivel (Nalki) DHX9G",u:"Pcs.",q:1,s:230,p:{"Iron DHX9G":1}},
  {n:"Ind. Cap (Glass) DHX9G",u:"Pcs.",q:1,s:155,p:{"Iron DHX9G":1}},
  {n:"Back Cover DHX9G",u:"Pcs.",q:1,s:80,p:{"Iron DHX9G":1}},
  {n:"Knob DHX9G",u:"Pcs.",q:1,s:195,p:{"Iron DHX9G":1}},
  {n:"Dial Top DHX9G",u:"Pcs.",q:1,s:210,p:{"Iron DHX9G":1}},
  {n:"Fibre Washer DHX9G",u:"Pcs.",q:3,s:540,p:{"Iron DHX9G":3,"Orient Kratos":3,"Payal H/w Galaxy":3}},
  {n:"Handle B DX2",u:"Pcs.",q:1,s:0,p:{"Iron DX2 Black":1}},
  {n:"Handle G DX2",u:"Pcs.",q:1,s:145,p:{"Iron DX2 Grey":1}},
  {n:"Cord Swivel (Nalki) DX2",u:"Pcs.",q:1,s:280,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Ind. Cap (Glass) DX2",u:"Pcs.",q:1,s:320,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Back Cover B DX2",u:"Pcs.",q:1,s:0,p:{"Iron DX2 Black":1}},
  {n:"Back Cover G DX2",u:"Pcs.",q:1,s:175,p:{"Iron DX2 Grey":1}},
  {n:"Knob DX2",u:"Pcs.",q:1,s:440,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"PBT DX2",u:"Pcs.",q:1,s:290,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Handle DX6",u:"Pcs.",q:1,s:120,p:{"Iron DX6":1}},
  {n:"Nalki DX6",u:"Pcs.",q:1,s:95,p:{"Iron DX6":1}},
  {n:"Back DX6",u:"Pcs.",q:1,s:0,p:{"Iron DX6":1}},
  {n:"Glass DX6",u:"Pcs.",q:1,s:210,p:{"Iron DX6":1}},
  {n:"Knob DX6",u:"Pcs.",q:1,s:160,p:{"Iron DX6":1}},
  {n:"Heatbarrier DX6",u:"Pcs.",q:1,s:85,p:{"Iron DX6":1}},
  {n:"Ceramic Spacer DX6 (9.2 MM)",u:"Pcs.",q:3,s:630,p:{"Iron DX6":3}},
  {n:"Fibre Washer DX6",u:"Pcs.",q:3,s:480,p:{"Iron DX6":3}},
  {n:"Knob/Ratchet Spring DX6",u:"Pcs.",q:1,s:195,p:{"Iron DX6":1}},
  {n:"SS Conn Patti DX6",u:"Pcs.",q:1,s:0,p:{"Iron DX6":1}},
  {n:"Cord Straightner Pop1K/NP750/1K/Dx2 G/B, DHX9, DX6",u:"Pcs.",q:1,s:940,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DHX9G":1,"Iron DX6":1}},
  {n:"Supply Cord 3 pin plug Pop,New Pop,Pop plus",u:"Pcs.",q:1,s:1080,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Supply Cord 3 pin plug DHX9",u:"Pcs.",q:1,s:220,p:{"Iron DHX9G":1}},
  {n:"Supply Cord 3 pin plug DX2 B/G",u:"Pcs.",q:1,s:385,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Supply Cord DX6",u:"Pcs.",q:1,s:150,p:{"Iron DX6":1}},
  {n:"Conn wire Blk 45MM Pop,New pop,Pop plus",u:"Pcs.",q:1,s:850,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Payal L/w Nexa":1}},
  {n:"Conn Wire 55MM 16/20 DX2 Grey/black",u:"Pcs.",q:1,s:310,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Polybag 8\"*12\" pop,new pop, pop plus,dx2",u:"Pcs.",q:1,s:2100,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Payal L/w Nexa":1}},
  {n:"Polybag 9\"*14\" DHX9G,Kratos",u:"Pcs.",q:1,s:680,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"Iron DX6":1,"SH DI 24":1}},
  {n:"Packing Patti pop,newpop,dx2,pop plus",u:"Pcs.",q:1,s:1760,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Payal L/w Nexa":1}},
  {n:"Thermocol Set DHX9,Kratos",u:"Pcs.",q:1,s:295,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Manual Pop/NP/DX2/DX6",u:"Pcs.",q:1,s:1450,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"Manual DHX9G",u:"Pcs.",q:1,s:185,p:{"Iron DHX9G":1}},
  {n:"Unit Carton Popular 1000w",u:"Pcs.",q:1,s:560,p:{"Iron Popular 1000w":1}},
  {n:"Unit Carton Popular Plus 750w",u:"Pcs.",q:1,s:320,p:{"Iron Popular Plus 750w":1}},
  {n:"Unit Carton New Popular Iron 750w",u:"Pcs.",q:1,s:430,p:{"Iron New Popular 750w":1}},
  {n:"Unit Carton New Popular Iron 1000w",u:"Pcs.",q:1,s:510,p:{"Iron New Popular 1000w":1}},
  {n:"Unit Carton DHX9G 1000w",u:"Pcs.",q:1,s:170,p:{"Iron DHX9G":1}},
  {n:"Unit Carton DX2 Black",u:"Pcs.",q:1,s:0,p:{"Iron DX2 Black":1}},
  {n:"Unit Carton DX2 Grey",u:"Pcs.",q:1,s:195,p:{"Iron DX2 Grey":1}},
  {n:"Unit Carton DX6",u:"Pcs.",q:1,s:90,p:{"Iron DX6":1}},
  {n:"Master Carton Popular 1000w",u:"Pcs.",q:0.1667,s:105,p:{"Iron Popular 1000w":0.1667}},
  {n:"Master Carton Popular Plus 750w",u:"Pcs.",q:0.0417,s:30,p:{"Iron Popular Plus 750w":0.0417}},
  {n:"Master Carton New Popular Iron 750w",u:"Pcs.",q:0.1667,s:72,p:{"Iron New Popular 750w":0.1667}},
  {n:"Master Carton New Popular Iron 1000w",u:"Pcs.",q:0.1667,s:88,p:{"Iron New Popular 1000w":0.1667}},
  {n:"Master Carton DHX9 G 1000w",u:"Pcs.",q:0.125,s:24,p:{"Iron DHX9G":0.125}},
  {n:"Master Carton DX2 Black",u:"Pcs.",q:0.1667,s:0,p:{"Iron DX2 Black":0.1667}},
  {n:"Master Carton DX2 Grey",u:"Pcs.",q:0.1667,s:35,p:{"Iron DX2 Grey":0.1667}},
  {n:"Master Carton DX6",u:"Pcs.",q:0.0417,s:18,p:{"Iron DX6":0.0417}},
  {n:"Warranty Card Bajaj Iron 2 Year",u:"Pcs.",q:1,s:3200,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DHX9G":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"Warranty Card Cromopaper Sticker 50*25",u:"Pcs.",q:1,s:2800,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DHX9G":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"Bajaj Printed Tape 2\"",u:"Roll",q:0.16,s:140,p:{"Iron Popular 1000w":0.16,"Iron Popular Plus 750w":0.16,"Iron New Popular 750w":0.16,"Iron New Popular 1000w":0.16,"Iron DX2 Black":0.16,"Iron DX2 Grey":0.16,"Iron DHX9G":0.17,"Iron DX6":0.055}},
  {n:"Strapping Belt Bajaj",u:"Roll",q:0.35,s:85,p:{"Iron Popular 1000w":0.35,"Iron Popular Plus 750w":0.35,"Iron DX2 Black":0.31,"Iron DX2 Grey":0.31,"Iron DHX9G":0.3,"Iron DX6":0.15,"Iron New Popular 750w":0.34,"Iron New Popular 1000w":0.34}},
  {n:"QR Code Sticker Bajaj 25*25",u:"Pcs.",q:3.167,s:4800,p:{"Iron Popular 1000w":3.167,"Iron Popular Plus 750w":3.167,"Iron New Popular 750w":3.167,"Iron New Popular 1000w":3.167,"Iron DX2 Black":3.167,"Iron DX2 Grey":3.167,"Iron DHX9G":3.125,"Iron DX6":3.04}},
  {n:"Bajaj Hologram",u:"Pcs.",q:1,s:2600,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1,"Iron New Popular 750w":1,"Iron New Popular 1000w":1,"Iron DHX9G":1,"Iron DX2 Black":1,"Iron DX2 Grey":1,"Iron DX6":1}},
  {n:"Studd 8MM DX2 G/B",u:"Pcs.",q:2,s:680,p:{"Iron DX2 Black":2,"Iron DX2 Grey":2,"Payal L/w Nexa":2}},
  {n:"Stud 10MM DHX9,Kratos",u:"Pcs.",q:2,s:490,p:{"Iron DHX9G":2,"Orient Kratos":2,"Payal H/w Galaxy":2,"SH DI 24":2}},
  {n:"Stud (12*7) Pop,New Pop,Pop plus",u:"Pcs.",q:2,s:1560,p:{"Iron Popular 1000w":2,"Iron Popular Plus 750w":2,"Iron New Popular 750w":2,"Iron New Popular 1000w":2}},
  {n:"Plain Tape 1/2\" (12MM*65 MTR)",u:"Roll",q:0.2,s:65,p:{"Iron Popular 1000w":0.2,"Iron Popular Plus 750w":0.2,"Iron New Popular 750w":0.2,"Iron New Popular 1000w":0.2,"Iron DX2 Black":0.2,"Iron DX2 Grey":0.2,"Iron DHX9G":0.2,"Iron DX6":0.2}},
  {n:"Screw 6*9.3 B type Pop/Pop Plus",u:"Pcs.",q:9,s:7200,p:{"Iron Popular 1000w":9,"Iron Popular Plus 750w":9}},
  {n:"Screw 6*9.5 B type Pop 1000w",u:"Pcs.",q:1,s:850,p:{"Iron Popular 1000w":1}},
  {n:"Screw 5/32x1/4 WOW Pop/Pop Plus",u:"Pcs.",q:2,s:1400,p:{"Iron Popular 1000w":2,"Iron Popular Plus 750w":2}},
  {n:"Screw 6x16 WOW Pop/Pop Plus",u:"Pcs.",q:1,s:920,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1}},
  {n:"Screw 6*5.2 ww BT Cut Pop/Pop Plus",u:"Pcs.",q:1,s:610,p:{"Iron Popular 1000w":1,"Iron Popular Plus 750w":1}},
  {n:"Screw 6*9.3 B type New Pop",u:"Pcs.",q:7,s:5600,p:{"Iron New Popular 750w":7,"Iron New Popular 1000w":7}},
  {n:"Screw 5/32x1/4 WOW New Pop",u:"Pcs.",q:2,s:1050,p:{"Iron New Popular 750w":2,"Iron New Popular 1000w":2}},
  {n:"Screw 6x16 WOW New Pop",u:"Pcs.",q:1,s:730,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Screw 6*9.5 B type New Pop",u:"Pcs.",q:2,s:0,p:{"Iron New Popular 750w":2,"Iron New Popular 1000w":2}},
  {n:"Screw 6*5.2 ww BT Cut New Pop",u:"Pcs.",q:1,s:480,p:{"Iron New Popular 750w":1,"Iron New Popular 1000w":1}},
  {n:"Screw 6*9.3 B type DX2",u:"Pcs.",q:9,s:3600,p:{"Iron DX2 Black":9,"Iron DX2 Grey":9}},
  {n:"Screw 6*9.5 B type DX2",u:"Pcs.",q:1,s:440,p:{"Iron DX2 Black":1,"Iron DX2 Grey":1}},
  {n:"Screw 5/32x1/4 WOW DX2",u:"Pcs.",q:2,s:760,p:{"Iron DX2 Black":2,"Iron DX2 Grey":2}},
  {n:"Screw 1/8*1/4 ww dhx9, Kratos",u:"Pcs.",q:7,s:1820,p:{"Iron DHX9G":7,"Orient Kratos":7,"Payal H/w Galaxy":7,"SH DI 24":7}},
  {n:"Screw 5/32*20.5 wow dhx9, kratos",u:"Pcs.",q:2,s:560,p:{"Iron DHX9G":2,"Orient Kratos":2,"Payal H/w Galaxy":2,"SH DI 24":2}},
  {n:"MS p/washer 4*9*2 dhx9, Kratos",u:"Pcs.",q:2,s:0,p:{"Iron DHX9G":2,"Orient Kratos":2,"Payal H/w Galaxy":2,"SH DI 24":2}},
  {n:"Screw 6x16 WOW DHX9,Kratos",u:"Pcs.",q:1,s:375,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Screw 8*7 BT cut DHX9,kratos",u:"Pcs.",q:4,s:980,p:{"Iron DHX9G":4,"Orient Kratos":4,"Payal H/w Galaxy":4,"SH DI 24":4}},
  {n:"Screw 8*6.5 BT cut DHX9,kratos",u:"Pcs.",q:1,s:260,p:{"Iron DHX9G":1,"Orient Kratos":1,"Payal H/w Galaxy":1,"SH DI 24":1}},
  {n:"Screw 6*9.5 A type WW DHX9",u:"Pcs.",q:1,s:195,p:{"Iron DHX9G":1}},
  {n:"Screw 6*9.5 A type WW DX6",u:"Pcs.",q:2,s:330,p:{"Iron DX6":2}},
  {n:"Screw 3/16*5/16 ww DX6",u:"Pcs.",q:2,s:275,p:{"Iron DX6":2}},
  {n:"MS Washer 4MM DX6",u:"Pcs.",q:3,s:510,p:{"Iron DX6":3}},
  {n:"Screw 6*13 ww DX6",u:"Pcs.",q:2,s:0,p:{"Iron DX6":2}},
  {n:"Screw 5/32*18MM wow DX6",u:"Pcs.",q:3,s:390,p:{"Iron DX6":3}},
  {n:"Screw 6*9.5 B DX6",u:"Pcs.",q:1,s:215,p:{"Iron DX6":1}},
  {n:"Screw 6*9.3 B type DX6",u:"Pcs.",q:2,s:440,p:{"Iron DX6":2}},
  {n:"Aluminium terminal Cover Kratos",u:"Pcs.",q:1,s:231,p:{"Orient Kratos":1}},
  {n:"Middle Name Plate Kratos",u:"Pcs.",q:1,s:0,p:{"Orient Kratos":1}},
  {n:"Chand/Dial top Sticker Kratos",u:"Pcs.",q:1,s:180,p:{"Orient Kratos":1}},
  {n:"Rating Label 53*23 Kratos",u:"Pcs.",q:1,s:204,p:{"Orient Kratos":1}},
  {n:"Handle Kratos, Galaxy",u:"Pcs.",q:1,s:231,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Cord Swivel (Nalki) Kratos,Galaxy",u:"Pcs.",q:1,s:697,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Ind. Cap (Glass) Kratos,Galaxy",u:"Pcs.",q:1,s:352,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Back Cover Kratos,Galaxy",u:"Pcs.",q:1,s:223,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Knob Kratos,Galaxy",u:"Pcs.",q:1,s:108,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Dial Top Kratos,Galaxy",u:"Pcs.",q:1,s:1123,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Supply Cord Kratos,Galaxy",u:"Pcs.",q:1,s:113,p:{"Orient Kratos":1,"Payal H/w Galaxy":1}},
  {n:"Manual cum Warranty Card Kratos",u:"Pcs.",q:1,s:1554,p:{"Orient Kratos":1}},
  {n:"Unit Carton Dry Iron Kratos",u:"Pcs.",q:1,s:31,p:{"Orient Kratos":1}},
  {n:"Master Carton Kratos",u:"Pcs.",q:0.125,s:8,p:{"Orient Kratos":0.125}},
  {n:"Payal H/w Galaxy Terminal Cover",u:"Pcs.",q:1,s:0,p:{"Payal H/w Galaxy":1}},
  {n:"Payal H/w Galaxy Middle N/P",u:"Pcs.",q:1,s:120,p:{"Payal H/w Galaxy":1}},
  {n:"Payal H/w Galaxy Chand",u:"Pcs.",q:1,s:0,p:{"Payal H/w Galaxy":1}},
  {n:"Rating Label Galaxy heavy weight",u:"Pcs.",q:1,s:72,p:{"Payal H/w Galaxy":1}},
  {n:"Manual Galaxy Heavy weight 1000w",u:"Pcs.",q:1,s:1375,p:{"Payal H/w Galaxy":1}},
  {n:"Unit Carton Galaxy heavy weight",u:"Pcs.",q:1,s:696,p:{"Payal H/w Galaxy":1}},
  {n:"Rating label Nexa light weight",u:"Pcs.",q:1,s:0,p:{"Payal L/w Nexa":1}},
  {n:"Handle Nexa light weight 1000w",u:"Pcs.",q:1,s:320,p:{"Payal L/w Nexa":1}},
  {n:"Cord Swivel Nexa light weight 1000w",u:"Pcs.",q:1,s:280,p:{"Payal L/w Nexa":1}},
  {n:"Glass Nexa light weight 1000w",u:"Pcs.",q:1,s:0,p:{"Payal L/w Nexa":1}},
  {n:"Back Nexa light weight 1000w",u:"Pcs.",q:1,s:155,p:{"Payal L/w Nexa":1}},
  {n:"Knob Nexa light weight 1000w",u:"Pcs.",q:1,s:310,p:{"Payal L/w Nexa":1}},
  {n:"Manual Nexa light weight 1000w",u:"Pcs.",q:1,s:2143,p:{"Payal L/w Nexa":1}},
  {n:"Warranty card Payal l/w Nexa",u:"Pcs.",q:1,s:1760,p:{"Payal L/w Nexa":1}},
];

const PRODUCTS = [
  {id:"Iron Popular 1000w",    short:"Pop 1000w",   color:"#f59e0b",icon:"⚡"},
  {id:"Iron Popular Plus 750w",short:"Pop+ 750w",   color:"#f97316",icon:"🔌"},
  {id:"Iron New Popular 750w", short:"NP 750w",     color:"#84cc16",icon:"🔧"},
  {id:"Iron New Popular 1000w",short:"NP 1000w",    color:"#22d3ee",icon:"💡"},
  {id:"Iron DHX9G",            short:"DHX9G",       color:"#a78bfa",icon:"🏭"},
  {id:"Iron DX2 Black",        short:"DX2 Black",   color:"#94a3b8",icon:"⬛"},
  {id:"Iron DX2 Grey",         short:"DX2 Grey",    color:"#64748b",icon:"🔲"},
  {id:"Iron DX6",              short:"DX6",         color:"#2dd4bf",icon:"🔩"},
  {id:"Orient Kratos",         short:"Kratos",      color:"#f43f5e",icon:"🌟"},
  {id:"Payal H/w Galaxy",      short:"Galaxy HW",   color:"#818cf8",icon:"🌌"},
  {id:"Payal L/w Nexa",        short:"Nexa LW",     color:"#34d399",icon:"✨"},
  {id:"SH DI 24",              short:"SH DI 24",    color:"#fb923c",icon:"🔑"},
];

const MATERIALS_STORAGE_KEY = "iron-stock-planner.materials.v1";
const ACTIVE_PROCESS_STORAGE_KEY = "iron-stock-planner.active-process.v1";
const PROCESS_HISTORY_STORAGE_KEY = "iron-stock-planner.process-history.v1";

function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage failures
  }
}

function roundQty(v) {
  return Number(Number(v || 0).toFixed(4));
}

function formatQty(v) {
  const num = Number(v || 0);
  if (Number.isInteger(num)) return num.toLocaleString();
  return num.toLocaleString("en-IN", { maximumFractionDigits: 4 });
}

function normalizeMaterial(m, index) {
  const mapped = Object.fromEntries(
    Object.entries(m?.p || {}).map(([k, val]) => [k, roundQty(Number(val))])
  );
  const baseId =
    m?.id ||
    `rm-${(m?.n || `mat-${index + 1}`)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 60)}`;

  return {
    id: baseId || `rm-${index + 1}`,
    n: m?.n || `Material ${index + 1}`,
    u: m?.u || "Pcs.",
    q: roundQty(Number(m?.q ?? 0)),
    s: roundQty(Number(m?.s ?? 0)),
    p: mapped,
  };
}

function getDefaultMaterials() {
  return RAW_MATERIALS.map((m, i) => normalizeMaterial(m, i));
}

function loadMaterials() {
  const stored = readStorage(MATERIALS_STORAGE_KEY, null);
  if (Array.isArray(stored) && stored.length) {
    return stored.map((m, i) => normalizeMaterial(m, i));
  }
  return getDefaultMaterials();
}

function createId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function hexRgb(h){
  return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)].join(",");
}

function useCountUp(target,dur=600){
  const [v,setV]=useState(0);
  const raf=useRef();
  useEffect(()=>{
    cancelAnimationFrame(raf.current);
    const t0=performance.now();
    const step=now=>{
      const p=Math.min((now-t0)/dur,1);
      const e=1-Math.pow(1-p,3);
      setV(Math.round(target*e));
      if(p<1)raf.current=requestAnimationFrame(step);
    };
    raf.current=requestAnimationFrame(step);
    return()=>cancelAnimationFrame(raf.current);
  },[target,dur]);
  return v;
}

function DonutChart({ok,shortage,critical}){
  const total=ok+shortage+critical;
  if(!total)return null;
  const R=42,cx=56,cy=56,C=2*Math.PI*R,g=3;
  const cr=critical/total*C,sh=shortage/total*C,ok_=ok/total*C;
  return(
    <svg width={112} height={112} style={{transform:"rotate(-90deg)"}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={11}/>
      {critical>0&&<circle cx={cx} cy={cy} r={R} fill="none" stroke="#ef4444" strokeWidth={11}
        strokeDasharray={`${Math.max(0,cr-g)} ${C}`} strokeLinecap="butt"/>}
      {shortage>0&&<circle cx={cx} cy={cy} r={R} fill="none" stroke="#f59e0b" strokeWidth={11}
        strokeDasharray={`${Math.max(0,sh-g)} ${C}`} strokeDashoffset={-cr} strokeLinecap="butt"/>}
      {ok>0&&<circle cx={cx} cy={cy} r={R} fill="none" stroke="#22c55e" strokeWidth={11}
        strokeDasharray={`${Math.max(0,ok_-g)} ${C}`} strokeDashoffset={-(cr+sh)} strokeLinecap="butt"/>}
    </svg>
  );
}

function MiniBar({pct,color}){
  return(
    <div style={{height:4,borderRadius:2,background:"rgba(255,255,255,0.07)",overflow:"hidden",width:"100%"}}>
      <div style={{height:"100%",background:color,width:`${pct}%`,borderRadius:2,
        transition:"width 0.55s cubic-bezier(.4,0,.2,1)"}}/>
    </div>
  );
}

export default function App(){
  const [materials,setMaterials]=useState(()=>loadMaterials());
  const [prod,setProd]=useState(null);
  const [qty,setQty]=useState(500);
  const [inputV,setInputV]=useState("500");
  const [fStatus,setFStatus]=useState("all");
  const [search,setSearch]=useState("");
  const [sort,setSort]=useState("status");
  const [hov,setHov]=useState(null);
  const [activeProcess,setActiveProcess]=useState(()=>readStorage(ACTIVE_PROCESS_STORAGE_KEY,null));
  const [processHistory,setProcessHistory]=useState(()=>readStorage(PROCESS_HISTORY_STORAGE_KEY,[]));
  const [processQtyInput,setProcessQtyInput]=useState("");
  const [crudForm,setCrudForm]=useState({id:null,name:"",unit:"Pcs.",stock:"",perUnit:"1"});
  const [notice,setNotice]=useState(null);

  const pObj=PRODUCTS.find(p=>p.id===prod);
  const activePObj=PRODUCTS.find(p=>p.id===activeProcess?.productId);

  const setFlash=(type,text)=>setNotice({id:Date.now(),type,text});

  const doSetQty=n=>{
    const safe=Math.max(1,Math.floor(Number(n)||1));
    setQty(safe);
    setInputV(String(safe));
  };

  useEffect(()=>{
    writeStorage(MATERIALS_STORAGE_KEY,materials);
  },[materials]);

  useEffect(()=>{
    writeStorage(ACTIVE_PROCESS_STORAGE_KEY,activeProcess);
  },[activeProcess]);

  useEffect(()=>{
    writeStorage(PROCESS_HISTORY_STORAGE_KEY,processHistory);
  },[processHistory]);

  useEffect(()=>{
    if(!notice)return;
    const t=setTimeout(()=>setNotice(null),3200);
    return()=>clearTimeout(t);
  },[notice]);

  useEffect(()=>{
    if(activeProcess){
      setProcessQtyInput(String(activeProcess.targetQty));
      return;
    }
    setProcessQtyInput("");
  },[activeProcess]);

  const mats=useMemo(()=>{
    if(!prod)return[];
    return materials
      .filter(m=>m.p?.[prod]!==undefined)
      .map(m=>{
        const perUnit=Number(m.p[prod])||0;
        const need=perUnit*qty;
        const status=m.s<=0?"critical":m.s>=need?"ok":"shortage";
        const gap=Math.max(0,need-m.s);
        const pct=need===0?100:Math.min(100,(Math.max(0,m.s)/need)*100);
        return{...m,perUnit,need,status,gap,pct};
      });
  },[materials,prod,qty]);

  const stats=useMemo(()=>({
    ok:mats.filter(m=>m.status==="ok").length,
    sh:mats.filter(m=>m.status==="shortage").length,
    cr:mats.filter(m=>m.status==="critical").length,
    total:mats.length,
  }),[mats]);

  const canMake=useMemo(()=>{
    if(!prod||!mats.length)return 0;
    return Math.max(0,Math.min(...mats.map(m=>m.perUnit>0?Math.floor(m.s/m.perUnit):Infinity)));
  },[prod,mats]);

  const rows=useMemo(()=>{
    let list=mats.filter(m=>fStatus==="all"||m.status===fStatus)
      .filter(m=>!search||m.n.toLowerCase().includes(search.toLowerCase()));
    list.sort((a,b)=>
      sort==="name"?a.n.localeCompare(b.n):
      sort==="stock"?a.s-b.s:
      sort==="perUnit"?b.perUnit-a.perUnit:
      sort==="req"?b.need-a.need:
      ({critical:0,shortage:1,ok:2})[a.status]-({critical:0,shortage:1,ok:2})[b.status]
    );
    return list;
  },[mats,fStatus,search,sort]);

  const canMakeAnim=useCountUp(canMake,700);
  const okAnim=useCountUp(stats.ok);
  const shAnim=useCountUp(stats.sh);
  const crAnim=useCountUp(stats.cr);
  const score=stats.total?Math.round(stats.ok/stats.total*100):0;
  const sc=c=>c==="ok"?"#22c55e":c==="shortage"?"#f59e0b":"#ef4444";
  const si=c=>c==="ok"?"✓":c==="shortage"?"▲":"✕";
  const sl=c=>c==="ok"?"OK":c==="shortage"?"SHORT":"ZERO";

  const resetCrud=()=>setCrudForm({id:null,name:"",unit:"Pcs.",stock:"",perUnit:"1"});

  const startProcess=()=>{
    if(!prod||!pObj){
      setFlash("error","Select a product before starting production process.");
      return;
    }
    if(activeProcess){
      setFlash("error","A process is already active. Complete or cancel it first.");
      return;
    }
    const targetQty=Math.max(1,Math.floor(Number(qty)||1));
    setActiveProcess({
      id:createId("proc"),
      productId:prod,
      productShort:pObj.short,
      targetQty,
      startedAt:new Date().toISOString(),
    });
    setFlash("success",`Process started for ${targetQty.toLocaleString()} ${pObj.short} units.`);
  };

  const cancelProcess=()=>{
    if(!activeProcess)return;
    setActiveProcess(null);
    setFlash("warn","Active process cancelled. No stock was deducted.");
  };

  const completeProcess=()=>{
    if(!activeProcess)return;
    const completedQty=Math.floor(Number(processQtyInput)||activeProcess.targetQty);
    if(!completedQty||completedQty<1){
      setFlash("error","Enter a valid completed quantity.");
      return;
    }
    if(completedQty>activeProcess.targetQty){
      setFlash("error",`Completed quantity cannot exceed target ${activeProcess.targetQty}.`);
      return;
    }

    const involved=materials
      .filter(m=>m.p?.[activeProcess.productId]!==undefined)
      .map(m=>{
        const perUnit=Number(m.p[activeProcess.productId])||0;
        const need=perUnit*completedQty;
        return{
          id:m.id,
          name:m.n,
          perUnit,
          need,
          stock:Number(m.s)||0,
          gap:Math.max(0,need-(Number(m.s)||0)),
        };
      });

    const shortage=involved.filter(x=>x.gap>0.0001);
    if(shortage.length){
      const preview=shortage.slice(0,3).map(x=>`${x.name} (-${formatQty(x.gap)})`).join(", ");
      setFlash("error",`Cannot complete process due to shortage in ${shortage.length} material(s): ${preview}${shortage.length>3?"...":""}`);
      return;
    }

    setMaterials(prev=>prev.map(m=>{
      const ratio=m.p?.[activeProcess.productId];
      if(ratio===undefined)return m;
      const cut=(Number(ratio)||0)*completedQty;
      return{...m,s:roundQty(Math.max(0,(Number(m.s)||0)-cut))};
    }));

    const totalCut=involved.reduce((sum,x)=>sum+x.need,0);
    const head=involved
      .filter(x=>x.need>0)
      .sort((a,b)=>b.need-a.need)
      .slice(0,4)
      .map(x=>`${x.name}: ${formatQty(x.need)}`);

    const finishedAt=new Date().toISOString();
    setProcessHistory(prev=>[
      {
        id:createId("done"),
        productId:activeProcess.productId,
        productShort:activeProcess.productShort,
        targetQty:activeProcess.targetQty,
        completedQty,
        startedAt:activeProcess.startedAt,
        finishedAt,
        totalCut:roundQty(totalCut),
        topCuts:head,
      },
      ...prev,
    ].slice(0,24));

    setActiveProcess(null);
    setFlash("success",`Process completed. Stock deducted for ${completedQty.toLocaleString()} units.`);
  };

  const submitCrud=e=>{
    e.preventDefault();
    if(!prod||!pObj){
      setFlash("error","Select a product first, then create/update raw material.");
      return;
    }

    const name=crudForm.name.trim();
    const unit=(crudForm.unit||"Pcs.").trim()||"Pcs.";
    const stock=Number(crudForm.stock);
    const perUnit=Number(crudForm.perUnit);

    if(!name){
      setFlash("error","Material name is required.");
      return;
    }
    if(Number.isNaN(stock)||stock<0){
      setFlash("error","Stock must be a number greater than or equal to 0.");
      return;
    }
    if(Number.isNaN(perUnit)||perUnit<0){
      setFlash("error","Per-unit consumption must be a number greater than or equal to 0.");
      return;
    }

    if(crudForm.id){
      setMaterials(prev=>prev.map(m=>
        m.id!==crudForm.id
          ?m
          :{
              ...m,
              n:name,
              u:unit,
              s:roundQty(stock),
              q:roundQty(perUnit),
              p:{...m.p,[prod]:roundQty(perUnit)},
            }
      ));
      setFlash("success",`Updated raw material: ${name}`);
    }else{
      const exists=materials.some(m=>m.n.toLowerCase()===name.toLowerCase()&&m.p?.[prod]!==undefined);
      if(exists){
        setFlash("error","This material already exists for selected product. Use edit instead.");
        return;
      }
      const m={
        id:createId("rm"),
        n:name,
        u:unit,
        q:roundQty(perUnit),
        s:roundQty(stock),
        p:{[prod]:roundQty(perUnit)},
      };
      setMaterials(prev=>[m,...prev]);
      setFlash("success",`Created new material: ${name}`);
    }

    resetCrud();
  };

  const editMaterial=m=>{
    if(!prod)return;
    setCrudForm({
      id:m.id,
      name:m.n,
      unit:m.u||"Pcs.",
      stock:String(m.s),
      perUnit:String(m.p?.[prod]??m.q??0),
    });
  };

  const deleteMaterial=m=>{
    if(!prod)return;
    const ok=window.confirm(`Delete "${m.n}" from ${pObj?.short||prod}?`);
    if(!ok)return;

    setMaterials(prev=>{
      const next=[];
      for(const item of prev){
        if(item.id!==m.id){
          next.push(item);
          continue;
        }
        const mapped={...item.p};
        delete mapped[prod];
        if(Object.keys(mapped).length===0)continue;
        next.push({...item,p:mapped});
      }
      return next;
    });

    if(crudForm.id===m.id)resetCrud();
    setFlash("success",`Deleted material mapping for ${pObj?.short||prod}.`);
  };

  return(
<div style={{minHeight:"100vh",background:"#090d18",color:"#e2e8f0",fontFamily:"'Syne','Segoe UI',sans-serif"}}>
<style>{`
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:rgba(255,255,255,.03)}
  ::-webkit-scrollbar-thumb{background:rgba(255,255,255,.14);border-radius:3px}
  input,button{outline:none;font-family:inherit}
  .pc{transition:transform .18s,box-shadow .18s,border-color .18s;cursor:pointer}
  .pc:hover{transform:translateY(-3px)!important}
  .mr{transition:background .1s}
  .mr:hover{background:rgba(255,255,255,.038)!important}
  .sb{transition:all .15s;cursor:pointer}.sb:hover{opacity:.82}
  .ch{cursor:pointer;user-select:none;transition:color .15s}.ch:hover{color:#e2e8f0!important}
  .tb{padding:5px 9px;border-radius:7px;border:1px solid rgba(255,255,255,.1);font-size:10px;background:rgba(255,255,255,.04);color:#cbd5e1;cursor:pointer;transition:all .16s}
  .tb:hover{opacity:.86}
  @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
  .fu{animation:fadeUp .3s ease both}
  .bl{animation:blink 1.8s ease-in-out infinite}
`}</style>

{/* NAV */}
<div style={{position:"sticky",top:0,zIndex:100,height:58,
  background:"rgba(9,13,24,.9)",backdropFilter:"blur(18px)",
  borderBottom:"1px solid rgba(255,255,255,.06)",
  display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 28px"}}>
  <div style={{display:"flex",alignItems:"center",gap:13}}>
    <div style={{width:34,height:34,borderRadius:9,
      background:"linear-gradient(135deg,#f59e0b 0%,#ef4444 100%)",
      display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🏗️</div>
    <div>
      <div style={{fontSize:14,fontWeight:800,letterSpacing:"-.2px",color:"#f8fafc"}}>IRON STOCK PLANNER</div>
      <div style={{fontSize:10,fontFamily:"'JetBrains Mono',monospace",color:"#475569",letterSpacing:".06em"}}>Apr '26 · Inventory + Production Control</div>
    </div>
  </div>
  <div style={{display:"flex",alignItems:"center",gap:20,fontSize:11,color:"#475569",fontFamily:"'JetBrains Mono',monospace"}}>
    <span style={{display:"flex",alignItems:"center",gap:5}}>
      <span style={{width:6,height:6,borderRadius:"50%",background:"#22c55e",display:"inline-block"}}/>LIVE
    </span>
    <span>{new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})}</span>
  </div>
</div>

<div style={{maxWidth:1440,margin:"0 auto",padding:"22px 26px 52px"}}>

  {notice&&(
    <div className="fu" style={{marginBottom:12,padding:"10px 13px",borderRadius:10,
      background:notice.type==="success"?"rgba(34,197,94,.12)":notice.type==="warn"?"rgba(245,158,11,.12)":"rgba(239,68,68,.12)",
      border:`1px solid ${notice.type==="success"?"rgba(34,197,94,.34)":notice.type==="warn"?"rgba(245,158,11,.34)":"rgba(239,68,68,.34)"}`,
      color:notice.type==="success"?"#4ade80":notice.type==="warn"?"#fbbf24":"#f87171",fontSize:12,fontWeight:600}}>
      {notice.type==="success"?"✓":notice.type==="warn"?"▲":"✕"} {notice.text}
    </div>
  )}

  {/* PRODUCT SELECTION */}
  <div style={{marginBottom:16}}>
    <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:13}}>
      <div style={{width:3,height:16,borderRadius:2,background:"#f59e0b"}}/>
      <span style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:".14em",color:"#475569"}}>Select Product Model</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:9}}>
      {PRODUCTS.map((p,i)=>{
        const active=prod===p.id;
        const cnt=materials.filter(m=>m.p?.[p.id]!==undefined).length;
        return(
          <div key={p.id} className="pc fu"
            style={{animationDelay:`${i*25}ms`,padding:"12px 13px",borderRadius:13,
              background:active?`rgba(${hexRgb(p.color)},.13)`:"rgba(255,255,255,.025)",
              border:`1.5px solid ${active?p.color:"rgba(255,255,255,.065)"}`,
              boxShadow:active?`0 0 22px rgba(${hexRgb(p.color)},.22)`:""}}
            onClick={()=>{setProd(p.id);setFStatus("all");setSearch("");}}>
            <div style={{fontSize:20,marginBottom:5}}>{p.icon}</div>
            <div style={{fontSize:11,fontWeight:700,color:active?p.color:"#94a3b8",lineHeight:1.3}}>{p.short}</div>
            <div style={{fontSize:9,color:"#2d3748",marginTop:3,fontFamily:"'JetBrains Mono',monospace"}}>{cnt} parts</div>
          </div>
        );
      })}
    </div>
  </div>

  {!prod&&(
    <div style={{textAlign:"center",padding:"68px 24px",border:"1px dashed rgba(255,255,255,.07)",borderRadius:20}}>
      <div style={{fontSize:50,marginBottom:14}}>🏭</div>
      <div style={{fontSize:20,fontWeight:800,color:"#1e2a3a",marginBottom:7}}>No Product Selected</div>
      <div style={{fontSize:13,color:"#1a2332"}}>Choose a product model above to manage raw materials and production process.</div>
    </div>
  )}

  {prod&&pObj&&(
  <div className="fu" style={{animationDelay:"40ms"}}>

    {/* TOP PANEL */}
    <div style={{display:"grid",gridTemplateColumns:"330px 1fr",gap:14,marginBottom:14}}>

      {/* Qty card */}
      <div style={{background:"rgba(255,255,255,.025)",borderRadius:15,
        border:"1px solid rgba(255,255,255,.065)",padding:18}}>
        <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:".12em",color:"#475569",marginBottom:13}}>
          Production Target
        </div>
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:12}}>
          <button className="sb" onClick={()=>doSetQty(Math.max(1,qty-100))}
            style={{width:34,height:34,borderRadius:8,background:"rgba(255,255,255,.05)",
              border:"1px solid rgba(255,255,255,.09)",color:"#64748b",fontSize:18}}>−</button>
          <input type="number" value={inputV} min="1"
            onChange={e=>{setInputV(e.target.value);const n=parseInt(e.target.value,10);if(!isNaN(n)&&n>0)setQty(n);}}
            style={{flex:1,background:"transparent",border:"none",color:"#f8fafc",
              fontSize:28,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",textAlign:"center"}}/>
          <button className="sb" onClick={()=>doSetQty(qty+100)}
            style={{width:34,height:34,borderRadius:8,background:"rgba(255,255,255,.05)",
              border:"1px solid rgba(255,255,255,.09)",color:"#64748b",fontSize:18}}>+</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,marginBottom:14}}>
          {[100,250,500,1000].map(n=>(
            <button key={n} className="sb" onClick={()=>doSetQty(n)}
              style={{padding:"5px 0",borderRadius:7,fontSize:11,fontWeight:600,
                background:qty===n?`rgba(${hexRgb(pObj.color)},.18)`:"rgba(255,255,255,.04)",
                border:`1px solid ${qty===n?pObj.color:"rgba(255,255,255,.07)"}`,
                color:qty===n?pObj.color:"#4b5563"}}>{n}</button>
          ))}
        </div>

        {/* Can-produce */}
        <div style={{borderRadius:11,padding:"11px 13px",
          background:canMake>=qty?"rgba(34,197,94,.07)":canMake>0?"rgba(245,158,11,.07)":"rgba(239,68,68,.07)",
          border:`1px solid ${canMake>=qty?"rgba(34,197,94,.2)":canMake>0?"rgba(245,158,11,.2)":"rgba(239,68,68,.2)"}`}}>
          <div style={{fontSize:9,color:"#4b5563",fontFamily:"'JetBrains Mono',monospace",letterSpacing:".06em",marginBottom:3}}>MAX PRODUCIBLE NOW</div>
          <div style={{fontSize:30,fontWeight:700,fontFamily:"'JetBrains Mono',monospace",letterSpacing:"-1px",
            color:canMake>=qty?"#4ade80":canMake>0?"#fbbf24":"#f87171"}}>
            {canMakeAnim.toLocaleString()}
          </div>
          <div style={{fontSize:10,color:"#374151",marginTop:2}}>
            {canMake>=qty?"✓ Target achievable":canMake>0?"▲ Partial production possible":"✕ Cannot produce — stock missing"}
          </div>
          <div style={{marginTop:8}}>
            <MiniBar pct={qty?Math.min(100,canMake/qty*100):0} color={canMake>=qty?"#22c55e":canMake>0?"#f59e0b":"#ef4444"}/>
          </div>
          <div style={{fontSize:9,color:"#2d3748",marginTop:4,fontFamily:"'JetBrains Mono',monospace"}}>
            {qty?Math.min(100,Math.round(canMake/qty*100)):0}% of {qty.toLocaleString()} target
          </div>
        </div>

        {/* Process actions */}
        <div style={{marginTop:11,padding:"11px 12px",borderRadius:10,
          border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.02)"}}>
          <div style={{fontSize:9,color:"#4b5563",fontFamily:"'JetBrains Mono',monospace",letterSpacing:".06em",marginBottom:6}}>PRODUCTION PROCESS</div>
          {!activeProcess&&(
            <>
              <div style={{fontSize:10,color:"#334155",marginBottom:8}}>Create process now and stock will be cut only when you click <strong>Complete Process</strong>.</div>
              <button className="tb" style={{width:"100%",background:"rgba(34,197,94,.15)",border:"1px solid rgba(34,197,94,.35)",color:"#4ade80",fontWeight:700}}
                onClick={startProcess}>
                ▶ Start Process ({qty.toLocaleString()} units)
              </button>
            </>
          )}
          {activeProcess&&(
            <>
              <div style={{fontSize:11,fontWeight:700,color:activeProcess.productId===prod?pObj.color:"#fbbf24",marginBottom:4}}>
                Active: {(activePObj?.short||activeProcess.productShort||activeProcess.productId)}
              </div>
              <div style={{fontSize:10,color:"#334155",marginBottom:8}}>
                Target {activeProcess.targetQty.toLocaleString()} units · Started {new Date(activeProcess.startedAt).toLocaleString("en-IN")}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                <span style={{fontSize:10,color:"#475569",whiteSpace:"nowrap"}}>Complete Qty</span>
                <input type="number" min="1" max={activeProcess.targetQty} value={processQtyInput}
                  onChange={e=>setProcessQtyInput(e.target.value)}
                  style={{flex:1,padding:"6px 8px",borderRadius:7,border:"1px solid rgba(255,255,255,.1)",
                    background:"rgba(255,255,255,.04)",color:"#e2e8f0",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                <button className="tb" style={{background:"rgba(34,197,94,.15)",border:"1px solid rgba(34,197,94,.35)",color:"#4ade80",fontWeight:700}}
                  onClick={completeProcess}>
                  ✓ Complete Process
                </button>
                <button className="tb" style={{background:"rgba(245,158,11,.15)",border:"1px solid rgba(245,158,11,.35)",color:"#fbbf24",fontWeight:700}}
                  onClick={cancelProcess}>
                  ⏹ Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Stats + Donut */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 140px",gap:12}}>
        {[
          {label:"Sufficient",val:okAnim,total:stats.ok,status:"ok",color:"#22c55e",desc:"Ready for production"},
          {label:"Shortage",val:shAnim,total:stats.sh,status:"shortage",color:"#f59e0b",desc:"Partial stock only"},
          {label:"Zero Stock",val:crAnim,total:stats.cr,status:"critical",color:"#ef4444",desc:"Must procure now"},
        ].map(s=>(
          <div key={s.label} style={{background:"rgba(255,255,255,.025)",borderRadius:15,padding:16,
            border:`1px solid rgba(${hexRgb(s.color)},.16)`,cursor:"pointer"}}
            onClick={()=>setFStatus(fStatus===s.status?"all":s.status)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <span style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#4b5563"}}>{s.label}</span>
              <span style={{fontSize:10,fontWeight:700,background:`rgba(${hexRgb(s.color)},.14)`,
                color:s.color,borderRadius:5,padding:"2px 7px"}}>{si(s.status)}</span>
            </div>
            <div style={{fontSize:38,fontWeight:800,color:s.color,letterSpacing:"-2px",
              fontFamily:"'JetBrains Mono',monospace",lineHeight:1,marginBottom:6}}>{s.val}</div>
            <div style={{fontSize:10,color:"#374151",marginBottom:10}}>{s.desc}</div>
            <MiniBar pct={stats.total?(s.total/stats.total)*100:0} color={s.color}/>
            <div style={{fontSize:9,color:"#2d3748",marginTop:4,fontFamily:"'JetBrains Mono',monospace"}}>
              {stats.total?((s.total/stats.total)*100).toFixed(0):0}% of {stats.total} materials
            </div>
          </div>
        ))}
        {/* Donut */}
        <div style={{background:"rgba(255,255,255,.025)",borderRadius:15,padding:16,
          border:"1px solid rgba(255,255,255,.065)",display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",gap:6}}>
          <div style={{position:"relative",width:112,height:112}}>
            <DonutChart ok={stats.ok} shortage={stats.sh} critical={stats.cr}/>
            <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",
              alignItems:"center",justifyContent:"center"}}>
              <div style={{fontSize:18,fontWeight:800,fontFamily:"'JetBrains Mono',monospace",
                color:score>=80?"#4ade80":score>=50?"#fbbf24":"#f87171",letterSpacing:"-1px"}}>{score}%</div>
            </div>
          </div>
          <div style={{fontSize:9,fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",color:"#374151",textAlign:"center"}}>
            Readiness
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:3,width:"100%"}}>
            {[["#22c55e","OK"],["#f59e0b","Short"],["#ef4444","Zero"]].map(([c,l])=>(
              <div key={l} style={{display:"flex",alignItems:"center",gap:5}}>
                <div style={{width:7,height:7,borderRadius:2,background:c,flexShrink:0}}/>
                <span style={{fontSize:9,color:"#374151"}}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* CRUD FORM */}
    <div style={{background:"rgba(255,255,255,.02)",borderRadius:14,border:"1px solid rgba(255,255,255,.065)",padding:14,marginBottom:14}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:10}}>
        <div style={{fontSize:11,fontWeight:700,color:"#e2e8f0"}}>
          Raw Material CRUD · <span style={{color:pObj.color}}>{pObj.short}</span>
        </div>
        <div style={{fontSize:10,color:"#475569",fontFamily:"'JetBrains Mono',monospace"}}>
          Create / Read / Update / Delete
        </div>
      </div>
      <form onSubmit={submitCrud} style={{display:"grid",gridTemplateColumns:"2fr 90px 130px 160px auto auto",gap:8,alignItems:"end"}}>
        <div>
          <div style={{fontSize:9,color:"#475569",marginBottom:4}}>Material Name</div>
          <input value={crudForm.name} onChange={e=>setCrudForm(v=>({...v,name:e.target.value}))}
            placeholder="e.g. Heating Coil"
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid rgba(255,255,255,.11)",background:"rgba(255,255,255,.035)",color:"#e2e8f0",fontSize:12}}/>
        </div>
        <div>
          <div style={{fontSize:9,color:"#475569",marginBottom:4}}>Unit</div>
          <input value={crudForm.unit} onChange={e=>setCrudForm(v=>({...v,unit:e.target.value}))}
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid rgba(255,255,255,.11)",background:"rgba(255,255,255,.035)",color:"#e2e8f0",fontSize:12}}/>
        </div>
        <div>
          <div style={{fontSize:9,color:"#475569",marginBottom:4}}>Stock Qty</div>
          <input type="number" min="0" step="0.0001" value={crudForm.stock}
            onChange={e=>setCrudForm(v=>({...v,stock:e.target.value}))}
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid rgba(255,255,255,.11)",background:"rgba(255,255,255,.035)",color:"#e2e8f0",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}/>
        </div>
        <div>
          <div style={{fontSize:9,color:"#475569",marginBottom:4}}>Qty per {pObj.short}</div>
          <input type="number" min="0" step="0.0001" value={crudForm.perUnit}
            onChange={e=>setCrudForm(v=>({...v,perUnit:e.target.value}))}
            style={{width:"100%",padding:"8px 10px",borderRadius:8,border:"1px solid rgba(255,255,255,.11)",background:"rgba(255,255,255,.035)",color:"#e2e8f0",fontSize:12,fontFamily:"'JetBrains Mono',monospace"}}/>
        </div>
        <button type="submit" className="tb" style={{padding:"9px 12px",height:36,
          background:crudForm.id?"rgba(59,130,246,.18)":"rgba(34,197,94,.18)",
          border:crudForm.id?"1px solid rgba(59,130,246,.35)":"1px solid rgba(34,197,94,.35)",
          color:crudForm.id?"#93c5fd":"#4ade80",fontWeight:700}}>
          {crudForm.id?"Update":"Create"}
        </button>
        <button type="button" onClick={resetCrud} className="tb" style={{padding:"9px 12px",height:36,
          background:"rgba(148,163,184,.16)",border:"1px solid rgba(148,163,184,.34)",color:"#cbd5e1",fontWeight:700}}>
          Clear
        </button>
      </form>
    </div>

    {/* TABLE */}
    <div style={{background:"rgba(255,255,255,.02)",borderRadius:16,border:"1px solid rgba(255,255,255,.065)",overflow:"hidden"}}>

      {/* toolbar */}
      <div style={{padding:"12px 18px",borderBottom:"1px solid rgba(255,255,255,.055)",
        display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
        <div style={{flex:1,minWidth:160,fontSize:12,fontWeight:700,color:"#f1f5f9"}}>
          <span style={{color:pObj.color}}>{pObj.short}</span>
          <span style={{color:"#374151",fontWeight:400}}> · {qty.toLocaleString()} units · {mats.length} materials</span>
        </div>
        <div style={{position:"relative"}}>
          <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:"#374151",fontSize:13}}>⌕</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search material..."
            style={{paddingLeft:28,paddingRight:10,paddingTop:7,paddingBottom:7,width:180,
              borderRadius:8,border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.04)",
              color:"#cbd5e1",fontSize:12}}/>
        </div>
        <div style={{display:"flex",gap:5}}>
          {[{k:"all",l:`All (${stats.total})`},{k:"critical",l:`✕ Zero (${stats.cr})`},
            {k:"shortage",l:`▲ Short (${stats.sh})`},{k:"ok",l:`✓ OK (${stats.ok})`}].map(f=>(
            <button key={f.k} className="sb" onClick={()=>setFStatus(f.k)}
              style={{padding:"6px 11px",borderRadius:7,fontSize:11,fontWeight:600,
                background:fStatus===f.k?
                  f.k==="all"?"rgba(255,255,255,.1)":f.k==="critical"?"rgba(239,68,68,.2)":
                  f.k==="shortage"?"rgba(245,158,11,.2)":"rgba(34,197,94,.2)":"rgba(255,255,255,.04)",
                border:`1px solid ${fStatus===f.k?
                  f.k==="all"?"rgba(255,255,255,.2)":f.k==="critical"?"rgba(239,68,68,.4)":
                  f.k==="shortage"?"rgba(245,158,11,.4)":"rgba(34,197,94,.4)":"rgba(255,255,255,.065)"}`,
                color:fStatus===f.k?
                  f.k==="all"?"#e2e8f0":f.k==="critical"?"#f87171":
                  f.k==="shortage"?"#fbbf24":"#4ade80":"#4b5563"}}>{f.l}</button>
          ))}
        </div>
      </div>

      {/* column headers */}
      <div style={{display:"grid",gridTemplateColumns:"26px 2.2fr 60px 90px 105px 105px 90px 180px 86px 110px",
        gap:8,padding:"8px 18px",background:"rgba(0,0,0,.22)",
        fontSize:9,color:"#374151",fontWeight:700,textTransform:"uppercase",letterSpacing:".09em",
        borderBottom:"1px solid rgba(255,255,255,.045)"}}>
        <div>#</div>
        <div className="ch" style={{color:sort==="name"?"#94a3b8":"#374151"}} onClick={()=>setSort("name")}>Material Name {sort==="name"?"↑":""}</div>
        <div style={{textAlign:"center"}}>Unit</div>
        <div className="ch" style={{textAlign:"right",color:sort==="perUnit"?"#94a3b8":"#374151"}} onClick={()=>setSort("perUnit")}>Per Unit {sort==="perUnit"?"↓":""}</div>
        <div className="ch" style={{textAlign:"right",color:sort==="req"?"#94a3b8":"#374151"}} onClick={()=>setSort("req")}>Required {sort==="req"?"↓":""}</div>
        <div className="ch" style={{textAlign:"right",color:sort==="stock"?"#94a3b8":"#374151"}} onClick={()=>setSort("stock")}>In Stock {sort==="stock"?"↑":""}</div>
        <div style={{textAlign:"right"}}>Gap</div>
        <div style={{textAlign:"center"}}>Coverage Bar</div>
        <div className="ch" style={{textAlign:"center",color:sort==="status"?"#94a3b8":"#374151"}} onClick={()=>setSort("status")}>Status {sort==="status"?"↕":""}</div>
        <div style={{textAlign:"center"}}>Actions</div>
      </div>

      {/* rows */}
      <div style={{maxHeight:560,overflowY:"auto"}}>
        {rows.length===0&&(
          <div style={{padding:"44px 24px",textAlign:"center",color:"#1e2a3a"}}>
            <div style={{fontSize:26,marginBottom:9}}>🔍</div>No materials match filter.
          </div>
        )}
        {rows.map((m,i)=>{
          const color=sc(m.status);
          const isH=hov===i;
          return(
            <div key={m.id} className="mr"
              onMouseEnter={()=>setHov(i)} onMouseLeave={()=>setHov(null)}
              style={{display:"grid",gridTemplateColumns:"26px 2.2fr 60px 90px 105px 105px 90px 180px 86px 110px",
                gap:8,padding:"9px 18px",alignItems:"center",
                background:isH?"rgba(255,255,255,.032)":i%2?"rgba(255,255,255,.01)":"transparent",
                borderBottom:"1px solid rgba(255,255,255,.035)"}}>
              <div style={{fontSize:9,color:"#1e2a3a",fontFamily:"'JetBrains Mono',monospace"}}>{i+1}</div>
              <div style={{fontSize:12,color:"#c4cdd6",fontWeight:500,lineHeight:1.35,display:"flex",gap:5,alignItems:"flex-start"}}>
                {m.status==="critical"&&<span className="bl" style={{color:"#ef4444",fontSize:7,marginTop:4,flexShrink:0}}>●</span>}
                <span>{m.n}</span>
              </div>
              <div style={{textAlign:"center",fontSize:9,color:"#2d3748",fontFamily:"'JetBrains Mono',monospace"}}>{m.u}</div>
              <div style={{textAlign:"right",fontSize:11,fontFamily:"'JetBrains Mono',monospace",color:"#6b7280",fontWeight:600}}>
                {formatQty(m.perUnit)}
              </div>
              <div style={{textAlign:"right",fontSize:12,fontFamily:"'JetBrains Mono',monospace",color:"#6b7280",fontWeight:500}}>
                {formatQty(m.need)}
              </div>
              <div style={{textAlign:"right",fontSize:12,fontFamily:"'JetBrains Mono',monospace",fontWeight:600,
                color:m.s<=0?"#ef4444":m.s>=m.need?"#4ade80":"#fbbf24"}}>
                {formatQty(m.s)}
              </div>
              <div style={{textAlign:"right",fontSize:12,fontFamily:"'JetBrains Mono',monospace",fontWeight:600,
                color:m.gap>0?"#f87171":"#1e2a3a"}}>
                {m.gap>0?`−${formatQty(m.gap)}`:"—"}
              </div>
              <div style={{paddingRight:4}}>
                <div style={{height:7,borderRadius:3.5,background:"rgba(255,255,255,.06)",overflow:"hidden",marginBottom:3}}>
                  <div style={{height:"100%",borderRadius:3.5,
                    background:m.pct>=100?`linear-gradient(90deg,${color},${color}aa)`:
                      m.pct>0?`linear-gradient(90deg,${color},${color}bb)`:color,
                    width:`${m.pct}%`,transition:"width .5s cubic-bezier(.4,0,.2,1)"}}/>
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <span style={{fontSize:9,color:"#2d3748",fontFamily:"'JetBrains Mono',monospace"}}>{m.pct.toFixed(0)}%</span>
                  <span style={{fontSize:9,color:"#1e2a3a"}}>
                    {m.s>0?`${formatQty(m.s)} / ${formatQty(m.need)}`:""}
                  </span>
                </div>
              </div>
              <div style={{textAlign:"center"}}>
                <span style={{display:"inline-flex",alignItems:"center",gap:3,
                  padding:"3px 9px",borderRadius:20,fontSize:9,fontWeight:700,
                  fontFamily:"'JetBrains Mono',monospace",letterSpacing:".04em",
                  background:`rgba(${hexRgb(color)},.11)`,color,
                  border:`1px solid rgba(${hexRgb(color)},.22)`}}>
                  {si(m.status)} {sl(m.status)}
                </span>
              </div>
              <div style={{display:"flex",justifyContent:"center",gap:5}}>
                <button className="tb" style={{padding:"4px 8px",fontSize:9,
                  background:"rgba(59,130,246,.14)",border:"1px solid rgba(59,130,246,.35)",color:"#93c5fd"}}
                  onClick={()=>editMaterial(m)}>
                  Edit
                </button>
                <button className="tb" style={{padding:"4px 8px",fontSize:9,
                  background:"rgba(239,68,68,.14)",border:"1px solid rgba(239,68,68,.35)",color:"#f87171"}}
                  onClick={()=>deleteMaterial(m)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* footer */}
      <div style={{padding:"10px 18px",borderTop:"1px solid rgba(255,255,255,.05)",
        display:"flex",justifyContent:"space-between",alignItems:"center",
        background:"rgba(0,0,0,.12)"}}>
        <div style={{fontSize:10,color:"#1e2a3a",fontFamily:"'JetBrains Mono',monospace"}}>
          {rows.length}/{mats.length} rows · sorted by {sort}
        </div>
        {stats.cr+stats.sh>0?(
          <div style={{fontSize:10,color:"#f87171",display:"flex",alignItems:"center",gap:5}}>
            <span className="bl">●</span>
            {stats.cr} zero-stock + {stats.sh} shortage items need procurement before production
          </div>
        ):(stats.total>0&&(
          <div style={{fontSize:10,color:"#4ade80"}}>✓ All {stats.total} materials sufficiently stocked for {qty.toLocaleString()} units</div>
        ))}
      </div>
    </div>

    {/* HISTORY */}
    <div style={{marginTop:14,background:"rgba(255,255,255,.02)",borderRadius:14,border:"1px solid rgba(255,255,255,.065)",padding:14}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <div style={{fontSize:11,fontWeight:700,color:"#e2e8f0"}}>Completed Production History</div>
        <div style={{fontSize:10,color:"#475569",fontFamily:"'JetBrains Mono',monospace"}}>{processHistory.length} records</div>
      </div>
      {processHistory.length===0&&(
        <div style={{fontSize:11,color:"#334155"}}>No completed process yet. Start and complete one to auto-cut stock and log history.</div>
      )}
      {processHistory.length>0&&(
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:9}}>
          {processHistory.slice(0,8).map(h=>(
            <div key={h.id} style={{borderRadius:10,padding:"10px 11px",border:"1px solid rgba(255,255,255,.08)",background:"rgba(255,255,255,.02)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
                <span style={{fontSize:11,fontWeight:700,color:(PRODUCTS.find(p=>p.id===h.productId)?.color||"#94a3b8")}}>{h.productShort||h.productId}</span>
                <span style={{fontSize:9,color:"#64748b",fontFamily:"'JetBrains Mono',monospace"}}>{new Date(h.finishedAt).toLocaleDateString("en-IN")}</span>
              </div>
              <div style={{fontSize:10,color:"#475569",marginBottom:6}}>
                Target {formatQty(h.targetQty)} · Completed {formatQty(h.completedQty)}
              </div>
              <div style={{fontSize:10,color:"#4ade80",fontFamily:"'JetBrains Mono',monospace",marginBottom:5}}>
                Total material cut: {formatQty(h.totalCut)}
              </div>
              <div style={{fontSize:9,color:"#334155",lineHeight:1.45}}>
                {(h.topCuts||[]).slice(0,3).join(" · ")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

  </div>
  )}
</div>
</div>
  );
}
