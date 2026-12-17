// Primitive // call by value
// 7 types : String, Number, Boolean, null, undefined, Symbol, BigInt


const score = 100; //dynamically typed language
const scoreValue = 100.3;

const isLoggedIn = false;
const outsideTemp = null;
let userEmail; //undefined

const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId);
console.log(id);
console.log(anotherId);


const bigNumber = 123456789012345678901234567890n;


//Non primitive or reference types
//Array, Objects, Functions

//Arrays
const heros = ['shaktiman', 'doga', 'nagraj']

//objects

let myObj = 
{
    name: 'souvik',
    age: '28'
}

//functions
const myFunction = function(){
    console.log("Hello World");
}

//typeof
//undefined -> undefined
//null -> object
//boolean -> boolean
//number -> number
//string -> string
//object (native and does not implement call) -> object
//object (native or host and does implement call) -> function
//function -> function
//array -> object
//symbol -> symbol
//bigint -> bigint

console.log(typeof bigNumber);



// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//Stack (Primitive), Heap (Non-Primitive)

let myYoutubename = "xyz";
let anotherName =  myYoutubename;
anotherName = "cac"

console.log(anotherName);
console.log(myYoutubename);

let userOne = {
    email: "user@google.com",
    upi: "user@ybl"
}

let userTwo = userOne;

userTwo.email = "souvik@google.com"

console.log(userOne.email);
console.log(userTwo.email);

