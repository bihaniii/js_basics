// class
class Person {
    name;
    email;
    #password;//private


constructor(nam1e,email,password) {
    this.name = nam1e;
    this.email = email;
    this.#password = password;

}
//get password
getPassword(){
    return this.#password;
}
getName(){
   return this.name;
}
getEmail(){
    return this.email;
}
introduce(){
    console.log("this is person class")
}

}

const john = new Person ("john doe","john@gmail.com","12345");
john.introduce();
console.log(john);
console.log(john.name);
console.log(john.getPassword());
const ram = new Person("Ram",'ram@gmail.com','12345');

//* Inheritance
class Student extends Person{
    //super() ->

  constructor (name,email,password,faculty,rollno,year){
    super(name,email,password);
    this.faculty = faculty;
    this.rollno= rollno;
    this.year =year;
}
introduce(){
    console.log("this student class")
}
}
const stud1 = new Student(
    "student 1",
    'stu1@gmail.com',
    '123',
    'BCT',
    48,
    2017,
);
console.log(stud1);
console.log(stud1.getPassword());
stud1.introduce();

//! abstraction

class CoffeeMaker{
    makeCoffee(){
        //start
        //water heating
        //coffee is ready
    }
    start(){
        console.log("starting");
    }
    #heatWater(){
        console.log("heating water");
    }
    #dispatch(){
        console.log("coffee is  ready");
    }
}

const cm = new CoffeeMaker();
cm.makeCoffee();

//cm
//cm.start()
//cm.heat()
//cm.ready()

//todo: static method, getter/setter , this keyword 
// Account (inital_amt, acc_name) -> 

