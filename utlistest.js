import print,{name,add as sum,click} from './utils.js';  //print default so no participating destructing no not written inside{}
//rename function using as
//only one default function from file
//default function can be rename directly without 'as' cause only one default allowed and that call outside{}

import * as utils from './utils1.js';

console.log(name);

sum(49,30);

click('buttonsearch');

print();

console.log(utils.getRandomnum());

utils.default();

//print1();

utils.multi(5,6);