//arrow function use =>
//has no name - annoymous 
//function keyword no need to declare

//without param
printsum=()=>console.log(30+40);
printsum();

//with param
let printName=(name)=>console.log("my name is "+name);
printName('manju');

let printMuttiplication=(x,y)=>console.log('multiplication '+(x*y));
printMuttiplication(4,9);

//if single param then without () also use
let country=countryname=>console.log(countryname);
country('india');

//call annoymous function
let printSum=(a,b)=>a+b;
let p=printSum(49,22);
console.log(p);


//function with {}

let browser=(browserName)=>{
    console.log(`${browserName} is launched `);
    console.log("open google.com ")
}

browser('firefox');




