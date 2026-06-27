

//function without return
function greet()
{
    console.log("javascript");
}
greet();

//function with return

function calc(a)
{
    return a*3;
}
let c=calc(4);
console.log(c);

//anonyous function 

let f=((a,b)=>{
    return a+b
});

let f1=f(4,5);
console.log(f1);

let mul=(a)=>
    { a=a*4;
        console.log(a);
    };
mul(10);

//IIFE
(function wel()
{
    console.log("welcome");
})();

//callback - function which as arugument to another function andd invoked when other function called

function test(a,b,callback)
{
   return callback(a,b);
}

function add(a,b)
{
    return a+b;
}

let addtion=test(4,6,add);
console.log(addtion);
/**
 * 
 * @param {string} name 
 */

function browserlaunch(name)
{
   switch(name.toLowerCase().trim())
   {
      case 'chrome':
        console.log("chrome launch");
        break;
      case 'fireFox':
        console.log("firefox launch ");
        break;
    default:
         console.log("invalid browser..");
   }
}

function testBrowser(name,callback)
{
    callback(name);
}

testBrowser('opera',browserlaunch);

//callback function with multiple values and add them all

function testadd(callback,...values)
{
    callback(...values);
}

function addnum(...vals)
{
    let sum=0;
    for(let i of vals)
    {
        sum=sum+i;
    }
    console.log(sum);
}

testadd(addnum,3,4,5,6);

//function experession assign to function cart

let getcart=function cart(product){
    console.log(product," added to cart");
    return true;
}

getcart('Thshirt');
console.log(typeof getcart)
console.log(getcart.name);

//function inside object - this refer to current object

let user={
    name:'nena',
    age:43,
    addr:'pune',
    getdata()
    {
       console.log(this.name," age is ",this.age,"stay in ",this.addr);
    }
}

user.getdata();
