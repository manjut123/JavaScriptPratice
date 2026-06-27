let user={
    //properties:key-value pair
    name:'manju',
    id:33,
    address:'pune',
    comp:'geti',
    //function without function keyword
    coding()
    {
        console.log("coding..");
        return 39;
    },

    login()
    {
        console.log(`${this.name} is login`);
    },


    travel()
    {
        console.log("travelling..");
        this.coding();
    }
};

console.log(user.name);

user.coding();//function call

let h=user.coding();
console.log(h);

user.login();

user.travel();

//console.log(user.login().name);