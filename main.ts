import type { user } from "./Interface.ts";
let username : string="jaswant";
let age: number| undefined=12;
let isWorking: boolean | null=null
console.log(username,age,isWorking);
isWorking=false;
console.log(username, age, isWorking);


let city='Kildare';
// city=12  gives error as city can be only string
let newCity : string | number='Kildare'
newCity = 12;


let middleName: null | undefined;
console.log(middleName);
middleName=null;
console.log(middleName);


let isAny: any= 'name';
isAny=12;
console.log(isAny);
isAny=false;
console.log(isAny);
// can be changed to any data type


