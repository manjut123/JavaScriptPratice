function login()
{
    console.log("login");
    search();
}

function search()
{
    console.log("searching  ");
    addtocart();  //stack overflow - max call stack exceeded error 
}

function addtocart()
{
    console.log("add to cart");
    login();
} 
 login();

 console.log("----------");
 //recusrion - find factorial - assignnemnt

 function test()
 {
    let x=10;
    let c=x+20;
    console.log(c);
    test() //recursion
 }