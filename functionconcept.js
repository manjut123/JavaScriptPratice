//paramater is in function and value/argument when passing it calling function
//function have 2 parameter a,b
function add(a,b){
    let c=a+b;
    return c;
}

let res=add(33,23)//value or arguments actual passing some value to fucntion

console.log(res);
/**
 * 
 * @param {string} studentname 
 * @returns student marks 
 */
function getstudentmarks(studentname){
    let marks=-1;
    if(studentname==='ravi')
        marks=90;
    else if(studentname==='sagar')
        marks=68;
    else if(studentname==='fina')
        marks=89;
    else
        console.log(`${studentname} is not found`);
       
    return marks;
}

let m=getstudentmarks("ravi");
console.log(m);

/**
 * @param {string} studentName 
 * @returns get student marks 
 */

//return works cause return value immediately and comes out of loop so no need to write break
//return and break not write together

function getStudentsmarks(studentName)
{
  console.log("getting student marks "+studentName);
  let m=-1;
  switch(studentName.trim().toLowerCase()){

     case 'ravi':
       return 90;
      
    case 'kira':
       return 89;
      
    case 'fina':
      return 78;
    
    default:
        console.log("not found");
        return -1;
       

}
}

let mrk=getStudentsmarks('ravi');
console.log(mrk);