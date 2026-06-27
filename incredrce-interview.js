let i=10;
let j=i++ + ++i;//10 10+1=11+12=22
console.log(i,j);

let a=10;
let b=20;
let c=a + b + a++ + b++ + ++a + ++b;
console.log(10+20+10+20+12+22)
//10--11--12
//20--21--22
//10+20+10+20+12+22
//a=12 b=22
console.log(c);
console.log(a);
console.log(b);