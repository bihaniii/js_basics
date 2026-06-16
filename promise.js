//! promise 

// state of promise 
//1.pending 
//2.fulfilled
//3.rejected 


const promise = new Promise((resolve,reject)=>{
    //async task
    setTimeout(()=>{
        resolve({message : "success"});
        reject({message : "error"});
    },3000);
});

console.log("start");
console.log("promise");

//! handing promise 
//let isLoading = true;
//promise 
  //.then((data)=>{
   // console.log(data);
    //console.log(promise);
 // })
  //.catch((error)=>{
    //console.log(error);
    //console.log("finally");
  //})
  //.finally(()=>{
   // console.log("finally")
//});


const promiseFunc =() => {
    return new Promise ((resolve,reject)=> {
        //async task 
        setTimeout(()=>{
            resolve({message :"sucess"});
        },3000)
    });
};
console.log("end")
promiseFunc().then(data=> {
    console.log(data);
})
.catch(error =>{
    console.log(error);
})

const getUser =() =>{
    return new Promise((resolve,reject) =>{
        setTimeout(()=> {
            const error =false;
            if(error){
                reject({message:"user fetch failed"});
            }else {
                resolve({
                    _id :10,
                    name: 'john doe',
                    email : "john@gmail.com",
                    password : "123456",
                });
            }
        },3000);
    });
};

getUser()  
 .then((data) => {
    console.log(data);
 })
 .catch((error)=>{
    console.log(error);
 });
 


const getPosts = (userId)=>{
    return new Promise ((resolve,reject)=>{

    setTimeout(() => {
   const error = false;
   if(error){
    reject({message:"post fetch failed"});
   }else{

    resolve ([
      {
        _id: 1,
        userId,
        title: "Post 1",
      },
      {
        _id: 2,
        userId,
        title: "Post 2",
      },
      {
        _id: 3,
        userId,
        title: "Post 3",
      },
    ]);
  }
    },2000);
});
};

const getComments =(postId)  => {
    return new Promise ((resolve,reject) =>{
    setTimeout(()=>{
        console.log("comments fetched");
        resolve([
         {
           postId :postId,
         _id :1,
          title : "Post1",
         },
         {
           postId :postId,
         _id :2,
          title : "Post2",
         },
         {
           postId:postId,
         _id :3,
          title : "Post3",
         },
        
        ]);
    },1000);
});
}
// promise chaining 
//getUser()
 //.then((user) =>{
    //console.log(user);
    //return getPosts(user._id);
 //})
 //.then((posts) =>{
   // console.log(posts);
 //})
 //.then((comments)=>{
    //console.log(comments);
 //})
 //.catch((error)=>{
   // console.log(error);
 //});

//console.log("end");

//! async function,async/await ,try/catch 
//const fetchData = async () => {
   // try {
   // const user = await getUser();
    //console.log(user);
   // const posts = await getPosts (user._id);
   // console.log(posts);
    //const comments =await getComments(posts[0]._id);
    //console.log(comments);
//} catch (error ){
   // console.log(error);
//}finally {
    //console.log("finally");
//}
//};
//fetchData();
//console.log("end");

//!fetch()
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
console.log("end");

const fetchData =async function getTodo(){
    try{
        const response = await fetch (
          "https://jsonplaceholder.typicode.com/todos/1"
        );
        const todo = await response.json();
        console.log(todo);   
    } catch (error){
        console.log(error);
    }finally {
        console.log("finally");
    }
}
fetchData();
console.log("end");

//https://jsonplaceholder.typicode.com/comments?postId=1 => posts[0].id


async function getComments1(){
    try {
        const response1 = await fetch (
            "https://jsonplaceholder.typicode.com/posts"

        );
        const posts = await response1.json();

        const response = await fetch (
          `https://jsonplaceholder.typicode.com/comments?postId=${posts[0].id}`
        );
        const comments = await response.json();
        console.log(comments);
    } catch (error){
        console.log(error);
    } finally {
        console.log("finally");
    }
}
getComments1();
console.log("end")


