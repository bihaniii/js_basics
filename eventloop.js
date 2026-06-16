// !event loop 

//* call stack 

//* web apis: timer ,dom events ,fetch ,promise:{state:pending,onResolve:(){},onReject(){},finally(){}}... geolocation

//* task queue => FIFO 
// 1.callback/ macro task queue ,1
// 2. mircotask queue ,2 

//* event loop 

fetch('https://jsonplaceholder.typicode.com/todos/1')
.then((response)=>{
    //console.log(response);
    return response.json();
})
.then((todo)=> {
    console.log(todo)
})
.then((error)=>{
    console.log(error)
});

console.log("a");

console.log("b");

promise 
  .then((data)=> {
    console.log(data);
  }) 
  .catch((error) =>{
    console.log(error);
  })
  .finally(()=>{
    console.log("finally");
  });

const timer_id = setTimeout(()=> {
    console.log("processing");
},2000);

console.log("c");



