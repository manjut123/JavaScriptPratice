//assigned variable,array to single line variable

let a=[1,2,3];
let[x,y,z]=a;

console.log(x);

let ar=[10,30];

let[a1,b1=50]=ar;

console.log(a1);
console.log(b1);

let restparm1=[3,4,2,4,5];
 let [t1,...vals]=restparm1;
 console.log(t1);
 console.log(vals);


let customer={
    name:'manju',
    age:34,
    city:'pune',
    zip:1010
};

function placeOrder({name,city})//object property-variable
{
    console.log(name,city);
}

placeOrder(customer);

function launchBrowser({browerName,headless,url})
{
    console.log(browerName,headless,url);
};

let page={
    title:'login',
    browerName:'chrome',
    url:'google.com',
    headless:true,
    footer:[1,2,3]
};

launchBrowser(page);