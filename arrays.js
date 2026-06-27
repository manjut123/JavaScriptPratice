let num=[10,20,30,40];
console.log(num);

console.log(num[0]);
console.log(num[4]);//undefined

console.log(num.length);

num[4]=60;

console.log(num);
console.log("new length "+num.length);

//assign directly index 10
num[10]=100;

console.log("new array");
console.log(num);
console.log(num[9]);

num[6]=78;
console.log(num);

//replac value
let str=['manju','rena'];
console.log(str);
str[1]='mena';
console.log(str);
str[5]='fina';
console.log(str);

//const - array allowed to reassigned

const n=[10,20,30]; //homegenous array-simllar type
n[0]=13;
console.log(n);
//n=[33,34,35];  //whole array declared as const then reassigned whole array is not allowed throw typeerror
//console.log(n);//one by one can change

//add new value allowed
n[5]=90;
console.log(n);

//difference data type allowed-hetrogenous 
let emp=['manju',34,'A',492993];
console.log(emp);
console.log(typeof emp); //object

//different way to decalr array
let a1=Array.of(1,2,3);
console.log(a1);

//char array conversion from string - it work for string type
let arr=Array.from('playwright');
console.log(arr);

let arr1=Array.from(2222)//not allowed
console.log(arr1);