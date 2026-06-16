//! functions
// block of code 
// function declaration
//function fun_name(){
    // body
//}
// function invocation/ call 
//fun_name();

//function greet(){
    //console.log("hello world");

//}
//greet();

//! function input
//function abc(name){
    //console.log("hello",name);
//}

//! default parameter
function greet(name="guest",age){
    console.log("hello",name,age);
}
greet("john",18);
greet(20,"doe");
greet();

function add(a,b){
    console.log(a+b);
}
add(2,3);
add(10);

//! function with return type
function add(a=0,b=0){
    console.log(a+b);
    let sum=a+b;
    return sum;
}

let result=add(2,3);
console.log(result);
let res=add(10);
console.log(res);

function iseven(num){
    if (num%2==0){
        return "true";
    }
    else{
        return 'false';
    }
}
let result1= iseven(6);
console.log(result1);

//! function expression
let x= 30+23;
const sub= function(a,b){
    return a-b;
};
//console.log(sub(10,5));

const isodd= function(c){
    if(c%2==0){
        return "false";
    }
   
    return 'true';
   
};
//console.log(isodd(3))

//! arrow function
const multiply =(a,b)=> a*b;
const double =a => a*2;
console.log(multiply(12,5));
console.log(double(3))

//* callback funtion
const parent= function(callback){
    console.log("parent");
    callback(10)
};
const child = function(a){
    console.log("child",a);
};
parent(child);


//* higher order function

const hof =()=>{
    console.log("hof");
    const child =() =>{
        console.log("children");
    };
    return child;
   
};
const children = hof(); //
children()
console.log(children)


const outer  =(num1) => {
    const inner =(num2)=>{
        return num1 +num2
    };
    return inner;

};
const add5 = outer(5);
const add10 = outer (10);

console.log(add5(10));
console.log(add5(15));
console.log(add10(15));

// todo : IIFE 
