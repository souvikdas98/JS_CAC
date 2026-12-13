let score = null;

// console.log(typeof score); // "object"

let valueInNumber = Number(score);
// console.log(typeof valueInNumber); // "number"
// console.log(valueInNumber); // NaN

// "33" => 33
// "33abc" => NaN
// true => 1
//false => 0

let isLoggedIn = "souvik";
let booleanIsLoggedIn = Boolean(isLoggedIn);
// console.log(booleanIsLoggedIn); // true

//1 => true
//0 => false
//"" => false
//"souvik" => true


let someNumber = 33;
let stringNumber = String(someNumber);
// console.log(typeof stringNumber); // "string"
// console.log(stringNumber); // "33"

// **************************** Operations ***********************

let value = 3;
let negValue = -value;
// console.log(negValue); // -3

// console.log(2**2); // 4 //power operator

let str1 = "Hello";
let str2 = " Souvik";
let str3 = str1 + str2;
// console.log(str3); // "Hello Souvik"

// console.log("3" + 2); // "32"
// console.log("3" + 2 + 2); // "322"
// console.log(2 + 2 + "3"); // "43"

// console.log(true); // true
// console.log(+true); // 1
// console.log(+false); // 0

// console.log(2 + true); // 3
// console.log(2 + false); // 2

// console.log(+""); // 0

let num1, num2, num3;
num1 = num2 = num3 = 2 + 2;
// console.log(num1, num2, num3); // 4 4 4  

let gameCounter = 100;
// gameCounter++;
// console.log(gameCounter); // 101

++gameCounter;
console.log(gameCounter); // 101
