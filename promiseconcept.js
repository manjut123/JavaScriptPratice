
let mypromise=new Promise((resolve,reject)=>{

    let flag=true;

    if(flag){
    setTimeout(()=>{
        let user={
            name:"manju",
            role:"qa",
            grade:"C"
        }
         resolve(user);
    },3000)
}
   else{
     setTimeout(()=>{
        reject("user not found -404..")
     },3000)
   }
});

mypromise
      .then((result)=>{
          console.log("data found 200..");
          console.log(result)
      })
      .catch((error)=>{
        console.log(error)
      })
      .finally(()=>{
        console.log("DB disconnected...")
      })


      let u1={
        name:"resha",
        sal:3400
      };

      let u2={
        name:"tina",
        sal:4000
      }
    
      let u3={
        name:"mohan",
        sal:6000
      }

      let u4={
        name:"manju",
        sal:5600
      }
     let ulist=[u1,u2,u3,u4];
    let mpromise1=new Promise((resolve,reject)=>{
      
        let res=[];

        for(u of ulist)
        {
            if(u.sal>2000 && u.sal<6000)
            {
                res.push(u);
            }
        }
         
        if(res.length>0)
        {
            resolve(res);
        }
        else{
            reject("user not found !!")
        }
       });

       mpromise1
            .then((result)=>{
                console.log(result);
            }
            )
            .catch((error)=>{
                console.log(error);
            });

      let mpromise=new Promise((resolve,reject)=>{
        let result=ulist.filter(u=>u.sal>3000 && u.sal<5000).map(u=>u.name);
         
        result.length?resolve(result):reject("user not found within required range!!");

      });

      mpromise.
          then((result)=>{
            console.log(result);
          })
          .catch((error)=>{
            console.log(error)
          })

    
