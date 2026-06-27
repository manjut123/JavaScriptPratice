let v=function test()
{
    console.log("testing ");
    return 10;
}

//error if call test()
//test()

//v is function experssion only
let v1=v();
console.log(v1);

//useful when lengthy function name supplied then experssion is useful

let waitfor=function explicitWaitforProduct(product)
{
    console.log(`wait for ${product} `);
    return true;
}

//console.log(waitfor);

let w=waitfor('mac');

console.log(waitfor.name); //return function name for which expression use