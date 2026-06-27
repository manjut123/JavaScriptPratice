
let sum=(a,b)=>a+b;

let s1=sum(4,5);

console.log(s1);
//function - anonoymous written and then actual function which calling this
let add=(a,b)=>a+b;
let sub=(a,b)=>a-b;
let mul=(a,b)=>a*b;
let div=(a,b)=>a/b;

//actual function whos calling above function as callback

function calculator(a,b,callback){
    console.log(callback(a,b));
}

calculator(10,30,add);
calculator(30,10,div);

/**
 * 
 * @param {string} BrowerName 
 */
function initBrowser(BrowerName)
{
    switch(BrowerName.trim().toLowerCase())
    {
        case 'chrome':
            console.log("launch chrome..");
            break;
        case 'firefox':
            console.log("launch firefox..");
            break;
        case 'Safari':
            console.log("launch Safari..");
            break;
        case 'IE':
            console.log("launch IE..");
            break;
        default:
            console.log("plz provide valid  browser..");
            break;
        
    }
}

function launchURL(browser,url,callback)
{
    console.log("start of test excution ..");
   callback(browser);   
    console.log("opening url ",url);

};

launchURL('chrome','google.com',initBrowser);

//directly pass function body as callback

function openSite(browser,callback)
{
    callback(browser);
}

openSite('geo',(BrowerName)=>
{
    switch(BrowerName.trim().toLowerCase())
    {
        case 'chrome':
            console.log("launch chrome..");
            break;
        case 'firefox':
            console.log("launch firefox..");
            break;
        case 'Safari':
            console.log("launch Safari..");
            break;
        case 'IE':
            console.log("launch IE..");
            break;
        default:
            console.log("plz provide valid  browser..");
            break;
        
    }
});

function calc(a,b,callback)
{
    return callback(a,b);
}

let c=calc(10,30,(a,b)=>a+b);

console.log(c);

let m=calc(10,40,function cal(a,b)
{ 
    return a*b;
});

console.log(m);

let num=[4,3,2,8,4,9];
num.forEach(e=>console.log(e+4));

let n=num.filter(e=>e>3);
console.log(n);

//restparameter in callback

function additionofNumbers(callback,...nums)
{
    return callback(nums);
}

let complex=additionofNumbers((nums)=>{
     let sum=1;
   for(e of nums)
   {
    sum=sum*e;
   }
   return sum;
},4,5,3);

console.log(complex);


//when function calling another function 
function first(callback)
{
    console.log("first...")
  callback();
}

function second()
{
    console.log("second ..") 
}

first(()=>second());
