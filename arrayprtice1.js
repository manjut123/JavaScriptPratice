
let a=[20,30,40,10];

//add very first in array
a.unshift(45);

console.log(a);

//shift will pop out first 
let c=a.shift();
console.log(c);

//push will push at the end
a.push(90);

//splice
// 20,30,40,10,90
a.splice(3,0,49);
a.splice(4,0,34);
a.splice(5,0,36);
console.log(a);

//[ 20, 30, 40, 49, 10, 90 ]

a.splice(3,0,44);

console.log(a);

//slice

let c1=a.slice(2,5);

console.log(c1);

let c2=a.slice(-4,0);

console.log(c2);

//filte,map,reduce
let a1=[3,5,6,7,8];
let num1=a1.filter(e=>e>3).map(e=>e*4).reduce((acc,cur)=>acc+cur);
console.log(num1);

/*string array*/

let fruits=['mango','appple','guava','papaya'];

let chk=fruits.map(e=>e.concat('fruit'));
console.log(chk);

for(let i in chk)
{
    if(chk[i]==='mango'){
        console.log("found at "+i);
    }
}
