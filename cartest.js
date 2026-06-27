
import {Car,Vechile,BMW} from './cardesign.js';

let b1=new BMW();
b1.start();
b1.stop();
b1.autopark();

let c1=new Car();
c1.refule();
c1.start();
c1.getEngineData();

console.log(Vechile.capcity); //static variable accessig using class name
console.log(b1.min_speed);  //public variable aceesing using child class object ref
