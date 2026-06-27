 let name='manju';

 function add(a,b)
{
    console.log(a+b);
}

let flag=true;

async function click(element)
{
    setTimeout(()=>{
        console.log(`element ${element} has clicked`);
    },3000)
};
export default function print()
{
    console.log("home page open..");
}



export{name,add,click};

