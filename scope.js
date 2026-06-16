//* global scope
let global_let ="global_let";
const global_const= "global_const";
var global_var = "global_var";
console.log(global_let);

//* block scope 
if (true){
    let block_let="block_let";
    const block_const="block_const"
    var block_var="block_var"
    console.log("------block------");
    //console.log(global_var);
    console.log(block_const,block_let,block_var);
}
console.log(block_var)
//* function scope 

//const scope=()=> {
    //let function_let="function_let";
    //const function_const="function_const";
    //var function_var="function_var";
    //console.log("------function----");
    //console.log(function_let,function_const,function_var)
    //console.log(global_var);
//};
//scope();

// console.log(function_let); function is not defined 
// console.log(function_const); function is not defined 
//console.log(function_var); function is not defined 

//* lexical scope 
//console.log("--lexical scope--");
//const outer =() =>{
    //let outer_let ="outer_let";
    //const inner=()=>{
        //let x =10
        //console.log(x);
        //console.log(outer_let);
        //const child =() => {
        //console.log("child");
        //console.log(x);
        //console.log(outer_let);
    //};
    //child()
    //};
    //inner()
//}
//outer();


// * scope chain

const outer =() =>{
    let outer_let ="outer_let";
    const inner=()=>{
        let outer_let ="inner let"
        let x =10
        console.log(x);
        console.log(outer_let);

        const child =() => {
        console.log("child");
        console.log(x);
        console.log(outer_let);
    };
    child()
    };
    inner()
}
//outer();

let x = 10;

if (true) {
    if (true) {
        console.log(x);
        x = 30;
    }

    console.log(x);
}

console.log(x);


function scope(){
    if (true){
        let x=40;
        console.log(x);
        x=56;
    }
    console.log(x)
}
console.log(x);
scope();
