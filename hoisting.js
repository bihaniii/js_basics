// ! hosting 
var x;
console.log(x);
x=10;
console.log(x);


hoist ();
function hoist(){
    console.log("hoist");
}

//hoist();
//* function expression
//a(); //?? TypeError: a is not defined 

//var a =12;
//a();
//b();
//var b = () => {
    //console.log("b")
//};

//c();
//let c =() =>{
    //console.log("c")
//};

// temporal dead zone ->TDZ

// difference between let const and var 
// declaration
// scope
// hoisting

//! memory creation phase 
// memory allocation
//! execution phase
// execute 
// memory initialize 

console.log(x);
var x =10
console.log(x);

hoist();

function hoist (){
    console.log("hoist")
};

hoist ();

//a();
var a =() => {
    console.log("a")
};
a();

