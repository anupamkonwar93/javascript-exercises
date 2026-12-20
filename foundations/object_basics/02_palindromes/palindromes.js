const palindromes = function (str) {
    const wStr = 'racecar' ;
    const arrStr = str
    .toLowerCase()
    .split('')
    .filter((character) => wStr.includes(character))
    .join('');

const reversedStr = arrStr.split('').reverse().join('');
return arrStr === reversedStr;

};

// Do not edit below this line
module.exports = palindromes;


//first needs to split the string into an array
// let str = "racecar" ;
// let arrStr = str
// .toLowerCase();
// .split("");
