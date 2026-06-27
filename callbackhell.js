//callbackhell--also called pyraid of doom
//one function calling another then another function calling other --

//example - coffe machine

function startMachine(callback){
    
    setTimeout(()=>{
        console.log("Starting machine...");
        callback();
    },5000)
};

function grindBeans(callback){
    setTimeout(()=>{
        console.log("Grinding beans..");
        callback();
    },2000)
};

function boilWater(callback)
{
    setTimeout(() => {
        console.log("Boiling water...");
        callback();
    }, 3000)
};

function brewCoffe(callback)
{
    setTimeout(() => {
        console.log("Brew Coffe...");
        callback();
    }, 2000);
}

function pourCoffe(callback)
{
 setTimeout(()=>
 {
    console.log("pouring coffe into mug");
    callback();
 }
)};

function pourCoffe1()
{
 setTimeout(()=>
 {
    console.log("pouring coffe into mug");
    console.log("Coffe is ready!!");
 }
)};

// startMachine(()=>
//    {
//       grindBeans(()=>{
//         boilWater(()=>{
//             brewCoffe(()=>{
//                 pourCoffe(()=>{
//                     console.log("Coffe is ready!!");
//                 }
//             )
//         })
//       })
// })
//    });

startMachine(() => {
  grindBeans(() => {
    boilWater(() => {
      brewCoffe(() => {

        pourCoffe1();   // no callback

        });
    });
  });
});