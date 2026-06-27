//template literal -back tick before 1 num key
//advantage - print same format 
//some string in single/double quote within strin sentance can be use using backtick-template literal
console.log(`this is 'js' learing`);
console.log(`this is "JS" learning`);

//dynamic value
let user='admin';
//onsole.log(`welcome ${user}');
console.log(`welcome ${user}`);
console.log('welcome '+user);

//print dynamic value in xpath like button=[text()='kohli']

let player='kholi';
console.log(`button=[text()='${player}']`);

//addition of variable
let h=10;
let g=20;
console.log(`sum of two ${h+g}`);

//same format print

let username="manju";
let pwd="admin12";

console.log(`user credential are
    username: ${username}
    password: ${pwd}`);
    