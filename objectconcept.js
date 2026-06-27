
let user={
    name:"manju",
    age:34,
    id:323,
    surname:'tanwar',

    address:
    {
        flat:5,
        building:'sky'

    }
}

console.log(user);
console.log(user.age);
console.log(user.address.building);
console.log(user['name']);

//update name
user.name='tina';
console.log(user.name);

//add new key-value
user.email='test@gj.com'
console.log(user);

//delete
delete user.email;
console.log(user);

//create object 4 - then interchange like u1=u2,u2=u3,u3=u4,u4=u1