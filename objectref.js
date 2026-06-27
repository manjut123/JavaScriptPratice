let u1={
    name:'jaya',
    age:23,
    address:'pune'
}

let u2={
    name:'hina',
    age:33,
    address:'mumbai'
}

let u3={
    name:'rina',
    age:21,
    address:'banglore'
}

let u4={
    name:'kaira',
    age:34,
    address:'delhi'
}

//4 objecte created in heap memory and print value as above
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log("------------------");
//u1 ref is now point to u2 object
u1=u2;
console.log(u1);
console.log(u2); //u1 and u2 are same point to hina object

//u2 ref point to u3 so u2 and u3 are same and u1 is old u2
console.log("---------------");
u2=u3;
console.log(u1);//old u2
console.log(u2);//u2 and u3 same
console.log(u3);

//u3 ref point to u4 and u3 and u4 are same. u2 is old u3 and u1 is old u2
console.log("-----------------------");
u3=u4;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);

console.log("--------------");
//u4 point to u1 which store old u2 so now u1 and u4 same point to rina
u4=u1;
console.log(u1);
console.log(u2);
console.log(u3);
console.log(u4);