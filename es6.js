// es6
// ECMA Script 6 -> 

//* let const 

//* template literal 

//* arrow function 

//* enhanced object literals 

let name = "john";

let key = "email";

function add(...params) {
    let sum = 0;

    for (let num of params) {
        sum += num;
    }

    return sum;
}

console.log(add(1));           
console.log(add(1, 45, 6, 7, 8)); 