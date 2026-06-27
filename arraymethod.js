let num=[10,30,23,20];
console.log(num);
num.push(55); //add at last
console.log(num);

num.unshift(33); //add at 0th index
console.log(num);

let i=num.pop();
console.log(i);//remove last element

let j=num.shift()
console.log(j);//remove first element

console.log(num);

console.log("_---------");

let fruits=['melon','appale','guava','cherry','mango','appale','dragon','appale'];

console.log(fruits.indexOf('appale'));

for(let i=0;i<=fruits.length-1;i++)
{
  if(fruits[i]==='appale')
  {
    console.log("apple found at "+i);
  }
}

for(let i in fruits)
{
    if(fruits[i]==='appale')
    {
        console.log(i);
    }
}

console.log("--------------");
//splice method

let cars=['toyoto','spender','mercedez','bmw','keya'];
cars.splice(1,2); //remove starindex 1 and endindex 2
console.log(cars);

cars.splice(1,0,'swift','mercedez'); //starindex 1 and endindex 0 meaning before startindex

console.log(cars);

cars.splice(1,0);
console.log(cars);

//add fiana in betweeb spender and mercedz

cars.splice(2,0,'fian');
console.log(cars);

let fruits1 = ['apple', 'banana', 'cherry', 'mango','pinple','strobey','kiwi'];
fruits1.splice(2,3,'melon');
console.log(fruits1);