//! Array
// []
// numbered index-> 0th index
//! new keyword
const arr = new Array(8,9);

//! array literal
const numbers=[1,2,3,4,5];

//* reading elements
//array_name[index]
const ele = numbers[0];
console.log(numbers);
console.log(numbers[4]);
console.log(ele);

//* adding elements 
//! from end
//push
// arr_name.push(item1,item2,...)
const res = numbers.push(12,67,55,45);
console.log(res);
console.log(numbers);

//! from beginning
// unshift
//arr.name.unshift(item1,item2,...)-> return length
numbers.unshift(100,200);
console.log(numbers);

//* remove elements
//! from end
// pop
// arr_name.pop()-> return removed element
//const rem = numbers.pop();
//console.log(rem);
//console.log(numbers);

//! from beginning
// shift
// arr_name.shift()-> return removed element
console.log(numbers);
numbers.shift();


//! len 
// array_name.length
console.log(numbers.length);
numbers.push(54);
console.log(numbers[numbers.length-1]);//num[7-1]

//*search 
//! arr.includes(el) -> return boolean
console.log(numbers.includes(2))
console.log(numbers.includes(20))
//! arr.indexOf(el) -> return index 
console.log(numbers.indexOf(2));
console.log(numbers.indexOf(20));
console.log(numbers.lastIndexOf(2));


//! join 
console.log(numbers.join(","));
console.log(numbers.join("-"));


