// fetch user 
// get posts
// get comments 
const getUser =(callback) => {
    setTimeout(()=>{   
        callback({
            _id :10,
            name : "john doe",
            email :"john@gmail.com",
            password:"123456",
        });
    },3000);
};
// get post 

const getPosts = (userId,callback)=>{
    setTimeout(() => {
    console.log("Posts fetched");

    callback([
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
    },2000);
}
  

const getComments =(postId)  => {
    setTimeout(()=>{
        console.log("comments fetched");
        console.log([
         {
           userId :userId,
         _id :1,
          title : "Post1",
         },
         {
           userId :userId,
         _id :2,
          title : "Post2",
         },
         {
           userId :userId,
         _id :3,
          title : "Post3",
         },
        
        ]);
    },1000);
};

// callback hell -> solution promise
//pyramid of doom
getUser((error,user) =>{
    if (error){
        console.log(error);
        return;
    }
    console.log("callback",user);

    getPosts(user._id,(error,posts) => {
        if (error){
            console.log(error);
            return;
        }
        console.log("callback",posts);
        
        getComments(posts[1]._id,(error,comments) =>{
            if(error){
                console.log(error);
                return;
            }
            console.log(comments);
        });
    });
});
  