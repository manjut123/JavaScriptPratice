
class Employee{
   name;
   age;
   salary;
   isperm;
/**
 * 
 * @param {String} name 
 * @param {number} age 
 * @param {number} salary 
 * @param {boolean} isperm 
 */
    constructor(name,age,salary,isperm)
    {
        this.name=name;
        this.age=age;
        this.salary=salary;
        this.isperm=isperm;
    }

    getinfo()
    {
        console.log(`Employee data: ${this.name},${this.age},${this.salary},${this.isperm}`);
    }

}

let e1=new Employee('manju',34,3747474,true);
e1.getinfo();