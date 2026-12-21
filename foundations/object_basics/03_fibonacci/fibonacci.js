 const fibonacci = function(indexMinO) {
    const fiboArr = createFibo();
  
  if (typeof indexMinO !== "number" || indexMinO < 0 || indexMinO >= fiboArr.length) {
  return "OOPS";
}
return fiboArr[indexMinO];
};

// Do not edit below this line
 module.exports = fibonacci;

//first lets create a function that creates a fibonacci sequence till 50th starting from number 1

 function createFibo() {
     const fiboArr = [];
     let prev = 1;
     let curr = 1;

    for ( let i = 1 ; i <=50 ; i++ ){
        fiboArr.push(prev);
        const next = prev + curr ;
        prev = curr;
        curr = next;
    }
    return fiboArr;
};
console.log(fibonacci(5));
// console.log(createFibo());

//next we creat a function that pulls a digit out of the fibonacci sequence when provided with its index number-1

// function pullFibo(indexMinO) {
//   const fiboArr = createFibo();
//   return fiboArr[indexMinO];
// }


