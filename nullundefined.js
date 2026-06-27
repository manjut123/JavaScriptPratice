let user=
{
    name:"manju",
    age : 34,
};

user=null;

//console.log(user.name) //typeerror null not have property

console.log(user?.name) // give undefined instead of throw error 