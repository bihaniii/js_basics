// ! async 

console.log("start")
console.log("processing")
console.log("end")

//* setTimeout 
// setTimeout(callback,timer)
console.log("processing");
setTimeout(()=> {
    console.log("processing");
},2000);

console.log("end");

//*setTimeout
//const timer_id = setTimeout (
    //(name1,num)=>{
        //console.log("processing"),num,name1);
    //},
    //2000,
    //"john",
    //23,
//);


//! setinterval()

let i=0;
setInterval(()=>{
    console.log(i);
    i++;

},1000);
console,log("end");
//todo: callback ,promise 

//! countdown timer 
// hr , min,sec 
// 1:12:9 -> 1:12:8 -> 1:12:7


