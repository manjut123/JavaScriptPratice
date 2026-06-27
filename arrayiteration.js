let num=[10,20,30,40];
let len=num.length-1;

for(let i=0;i<=len;i++)
{
console.log(num[i]);
}

for(let i=0;i<=num.length;i++) //undefined at last index
{
console.log(num[i]);
}

for(let i=0;i<num.length;i++) //proper data
{
console.log(num[i]);
}

//for..of loop
let n=[23,24,45,56];
n[8]=90;
for(let e of n)
{
    console.log(e);
}

//for..in loop for index in array
let n1=[19,23,24,25];
for(let i in n1)
{
    console.log(i+" = "+n1[i]);
}

//condition inside loop
let emp=['manju',34,'A',,'SDET2','PERMANANT',492993];
for(let e of emp)
{
    console.log(e);
    if(e === 'SDET2')
    {
        console.log("HIKE 10%");
        break;
    }
}
console.log("-------------");
//print reverse order
let len1=emp.length-1;
for(let i=len1;i>=0;i--)
{
    console.log(emp[i]);
}

//reverse array using for--of
let m1=[30,40,50,60];
let m2=[];
console.log(m1);
for(let i of m1)
{
    m2.unshift(i);
}
console.log(m2);


console.log(m4);
let m3=[90,89,23,34];
let cnt=m3.length-1;
for(let e in m3)
{
    e=cnt
    console.log(m3[e]);
    cnt--;
}