const add = function(a,b) {
  return a + b ;
	
};

const subtract = function(a,b) 
  {
	return a - b ;
};

const sum = function(arr) {
 const sumRed = arr.reduce((total, nums) => {
  return total + nums ;
 }, 0

 );
  return sumRed ;
	
};

const multiply = function(arr) {
  const mulRed = arr.reduce((total, nums) => {
  return total * nums ;
 }, 0

 );
  return mulRed ;

};

const power = function(a , b) {
  return a ** b ;
	
};

const factorial = function() {
	
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
