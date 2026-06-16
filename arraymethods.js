//! array methods 
//? push, pop, shift, unshift, at, includes, indexof, lastindexof ..

const numbers =[23,4,5,6,7];

//* forEach 
// arr_name.forEach(callback)
const callback = (value,index,array) => {
    //
    console.log(value,index,array);
    return value*2;
};
numbers.forEach((val, index) => {
    //
    console.log(index);
});

let double =[];
numbers.forEach((val,index)=> {

    console.log(index)
    double.push(val*2);
});

// *map 
// arr.map(callback)
//returns new array
const doubled =numbers.map((val) =>{
    return val*2;
});
console.log(doubled)

// filter 
// return new array 
//array.filter 
const even = numbers.filter((val)=>{
    if(val %2 ==0){
        return val;
    }
});
const even1 = numbers.filter((val,index)=> val%2 ==0);
const odd = numbers.filter((val,index) => val%2 !=0)
console.log(even);
console.log(even1)
console.log (odd)

 //reduce 
const totalsum = numbers.reduce((acc, val)=>{
    return (acc+= val);
});
console.log(totalsum)
console.log(numbers)

const cart ={
    user:{},
    items:[
        {product:{id:1,price:1000},quantity:12},
        {product:{id:2,price:100},quantity:10},
        {product:{id:3,price:1500},quantity:12},
    ]
};
console.log(numbers);
const totalsum1= cart.items.reduce((acc,val)=>{
    return(acc+=val.product.price*val.quantity);
},0);
console.log(totalsum1)

// find 
const a = cart.items.find((val)=>{
    if (val.product.id ==2){
        return val.product.id;
    }
},0);
numbers.find((val)=>(val >20));
 
console.log(a)
//* findIndex
console.log(cart.items.findIndex((item) => item.product.id == 20))
//* every/some
// returns boolean 
console.log(numbers.every((val)=> val>2));
console.log(numbers.every((val)=> val>10));
console.log(numbers.some((val)=> val>10));
// * sort ( bubble swap)
console.log(numbers)
numbers.sort((a,b)=>{
    return a-b;
});
//+ve -> swap
//-ve -> no swap 
// 0 -> no swap
console.log(numbers)
