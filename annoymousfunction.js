let world=function()
{
    console.log('hello');
}

//function has no name - annoymous so experession use to call it

world();

let sum=function(x,y)
{
    let a=x+y;
    return a;
}

let s=sum(40,30);
console.log(s)

console.log(sum); //give function name 
/**
 * 
 * @param {string} browserName 
 */
let initalizeDriver=function(browserName){
    console.log(`initialiizing ${browserName}`);

    switch(browserName.trim().toLowerCase())
    {
        case 'chrome':
            console.log("launching chrome ");
            return true;
        case 'firefox':
             console.log("firefox launching..");
             return true;
       default:
            console.log("proper browser name not given..")
            return false;
    }
};

let init=initalizeDriver('opera');
if(init)
{
    console.log('enter url:google.com');
}

//restparamaters in arrowfunction

let userdetails=(...details)=>{
    console.log(details);
    return details.length;
};

let l=userdetails('manju',33,'pune','india','qa');
console.log(l);