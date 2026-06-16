//! this -> {}
//function a(){
    //console.log(this)
//}
//a();
//console.log(this)

//let user ={
    //name : "john doe",
    //email: "jon@gmail.com",
    //getName : function(){
        //console.log(this)
    //},
//};

//user.getName();

//let user ={
    //name:"john doe",
    //email : "jon@gmail.com",
    //getName : function (){
        //const a =()=>{
            //console.log(this);
        //};
        //a();
    //},
//};

//const fn = user.getName;
//fn();

class User {
    constructor(name, email){
        this.name = name;
        this.email = email;
    }
    getName(){
        console.log(this.name);
    }
}
const u = new User("john","j@gmail.com");
//this -> {}
// {name:'john'}
u.getName();

//* function object 
//! call,apply and bind

function introduce(){
    console.log("this is",this.name);
}
let user ={
    name :"john doe",
    email:"jon@gmail.com",
};
introduce.call(user ,10 ,"j@gmail.com");
introduce.apply(user,[12,"j@gmail.com"]);


//! bind 
const fn = introduce.bind(user);
fn(12,"a@gmail.com");