

class Vechile{

    static capcity=6;
    min_speed=100;
    start()
    {
        console.log("Vechicle -- started ");

    }
    
    #getEngine()
    {
        console.log("private data");
    }

    getEngineData()
    {
        this.#getEngine();  //calling private method - encapsulation
    }

    stop()
    {
        console.log("Vechicle--stopped..");
    }
};

class Car extends Vechile
{
 refule()
    {
        console.log("Vechicle refuling..");
    }
}

class BMW extends Car
{
   start()//overrriden
    {
        console.log("BMW Starting...");
    }

    autopark()//own
    {
        console.log("BMW Autoparking...");
    }
}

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

export{Car,Vechile,BMW};