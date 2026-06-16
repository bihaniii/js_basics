//!closure 
//const Counter =() => {
    //let count = " parent scope"

    //return ()=>{
        //console.log(count);
    //};
//};
//const child =Counter();
//const child1= Counter();
//child()
//child1()

//const Counter =() =>{
    //let count =0;
    //return () => {
        //count++;
        //console.log(count)
    //};
//};

//const counter = Counter()
//const counter1 = Counter()
//counter();
//counter();
//counter();
//counter();
//counter1();
//counter1();

const Counter =() =>{
    let count =0;

    return {
        increment(){
            count++;
            return count
        },
        decrement(){
            count--;
            return count;
        },
        Count(){
            return count;
        },
    };
};

const counter = Counter();
const Counter1= Counter();
console.log( counter.increment())
console.log(counter.increment())
console.log(counter.decrement())
console.log(counter.decrement())
console.log(counter.Count())
