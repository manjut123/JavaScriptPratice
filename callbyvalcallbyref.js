//call by value - original not change - pass copy
let a=10;

function calc(c)
{
    c=c*10;
    console.log(c);
}

console.log(a);
calc(a);
console.log(a);

//call by ref-pass ref to original data hence original is updated - not copy

let arr=[1,3,4,5]

function mul(a1)
{
   a1[3]=8;
}

mul(arr);
console.log(arr);

let user1={
    name:'rena',
    age:33,
    addr:'pune',
    sal:43000
}

let user2={
    name:'mena',
    age:34,
    addr:'pune',
    sal:45000
}

let uarr=[user1,user2];

function calchike(users)
{
    for(let u of users)
    {
         if(u.name==='rena')
         {
            u.sal=+3000;
         }
    }
}

calchike(uarr);

for(let i of uarr)
{
    console.log(`${i.name} has salary ${i.sal}`);
}