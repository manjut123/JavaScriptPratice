let marks=44;

function myTest(){
    return new Promise((resolve,reject)=>{
    if(marks>50)
    {
        resolve(`student passed with ${marks}`);
    }
    else{
        reject(`student failed with ${marks}`);
    }
})
};

let testPromise=myTest();

testPromise
    .then((result)=>
    {
        console.log(result)
    })
    .catch((error)=>
    {
        console.log(error)
    })

    /*Steps:

1️⃣ Place Order → 1 sec
2️⃣ Preparing Food → 2 sec
3️⃣ Out for Delivery → 2 sec
4️⃣ Delivered → 1 sec
*/

function placeOrder()
{
    return new Promise((resolve,reject)=>{
        
    setTimeout(()=>{
        console.log("Order placed..");
        resolve();
    },1000)
})
};

function prepareFood(callback)
{
    return new Promise((resolve,reject)=>{
        
    setTimeout(()=>{
        if(Math.random<0.7)
        {
        console.log("Preparing food...");
        resolve();
        }
        else{
            reject("Kitchan problem !!");
        }
    },2000)
})
};

function outDelivery(callback)
{
    return new Promise((resolve,reject)=>{
  setTimeout(()=>{
    console.log("Out for delivery..");
    resolve();
  },3000)
})
};

function delivered(callback)
{
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("Food delivered...");
        resolve();
    })
})
};

placeOrder()
   .then(prepareFood)
   .then(outDelivery)
   .then(delivered)
    .then(()=>
    {
        console.log("Enjoy Food!!!");
    })
    .catch((error)=>
    {
        console.log("Order cancelled due to issue..",error);
    })
    


