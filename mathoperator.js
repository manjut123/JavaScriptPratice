//concat with +
console.log("1"+1);

//substrct with -
console.log("1"-1);// converted to int if other than + operator so 1-1 is 0
console.log("3"-1);//2
console.log("hello"-1);//Nan
console.log("welcome"-2);//Nan
console.log("4"-"1");//3
console.log("hello"-"hi");//Nan

//multiplication 
console.log(1*"2");//2 comveretd to number cause operator is - i.e other than +
console.log(-1+"1"*1)//0 -1+1*1
console.log(1+"1"-2);//9

//division
console.log(10+"10"/"2");
console.log("23"/"4");
console.log("10"/2);
console.log(10/"2");
console.log(10-"10"-10);
console.log(10+"10"-10);

//unary plus + operator
console.log(+"43"+4);//addition=47
console.log("33"+2);//concate - 332
let bill=1000;
console.log(+bill+100);

//unary negtation - operator
console.log(-"43"+3);
let bp=300;
console.log(-bp+20);

let w="304";
console.log(Number.parseInt(w)+4);
let bmi="33.44";
console.log(Number.parseFloat(bmi)+100);

console.log(-1+"1");//-11
console.log(-"43"+"5");//-435
console.log("32"-4);//32-4=28
console.log(+32-"23");

//divide by 0
console.log(9/0); //divide by 0 give infinity
console.log(0/0);//NaN
console.log(0.0/0);//Nan

console.log(4/2);
console.log(9/2);

console.log(0/8);//0 - 0 div by num give 0

console.log("9"/2);//4.5

console.log(9%2);
console.log(8%2);

console.log(100%3);

console.log("9"/"hello");