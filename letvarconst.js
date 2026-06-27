//declartion -redeclaration allowed 
var a=10;
var a=20;

console.log(a);

//reassignment allowed
a=40;
console.log(a);

//hoisting allowed
console.log(f);
var f=34;

//let - redeclaration not allowed
let b=20;
//let b=30;

//reassignment allowed
b=40;
console.log(b);

//hoistng allowed but error at runtime
//console.log(k);
let k=90;

//const - declaration and assignment at same time mandatory
const PI=3.14;
console.log(PI);

//Redeclartion and reassignment of const not allowed

