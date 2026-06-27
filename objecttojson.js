
//Js object->JSON-- serlization(marshelling)
//json->js object--deserilization(unmarshelling)
//json is string not object

let user={
    name:'manju',
    age:34,
    stay:'pune',
    address:{
        flat:883,
        building:'highrise',
        landmar:'bata showroom'
       },

    device:['mac','mobile','ipad']
        
};

let userjson=JSON.stringify(user,null,2);//json print correctly every key in newline
console.log(userjson);
console.log(typeof userjson);

let userjson1=JSON.stringify(user);
console.log(userjson1);

//convert JSON to JS object

let userobject=JSON.parse(userjson);
console.log(userobject);
console.log(typeof userobject);

//compare value - mostly use in api validation
console.log(user.name===userobject.name);

console.log(user.device.length===userobject.device.length);

console.log(user.address.flat===883);


//object iteration using for..in
console.log("------------");
for(let i in user)
{
    console.log(i,": ",user[i]);
}

//null ref
user=null;
console.log(user.name); //typeerror cannot read property of null