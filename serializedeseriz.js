//serilization converting js object to json string
let user={
    name:'dina',
    age:33,
    addr:{
        flat:594,
        floor:3,
        location:'gera'
    }
}

let jsonstr=JSON.stringify(user);

console.log(jsonstr);

//deserilzation converting json string to js object

let jsobj=JSON.parse(jsonstr);

jsobj.age=45;
console.log(jsobj.age," ",user.age);

//optional chaining - return undefined instead of error if object is null or undefined

let u2=user;

u2=null;

console.log(u2?.name);

//for in -- iterate addr function inside object

let setkey=Object.keys(user);
for(let u in user)
{
    if(u==='addr')
    {
       for(let i in user[u])
       {
          console.log(i," ",user[u][i]);
       }
}
};