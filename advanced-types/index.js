"use strict";
// 1 - array
const lyrics = ["a", "b"];
const numbers = [1, 2, 3];
lyrics.push("c");
// number.push(1)
console.log(lyrics);
// 2 - array other sintaxe
const numbers2 = [1, 2, 3];
const lyrics2 = ["a", "b"];
//lyrics2.push(1)
lyrics2.push("c");
// 3 - any
let any = 5;
any = "leandro";
const array = ["qualquer", 3];
// 4 - function parameters
const soma = (a, b) => {
    console.log(a + b);
};
soma(5, 6);
function hi(text) {
    console.log(text);
}
hi("hi");
// 5 - return function (): type
function returnSoma(a, b) {
    // return `soma = ${a + b}`
    return a + b;
}
returnSoma(5, 6);
// returnSoma(5, "6")
// 6 - anonymous 
setTimeout(() => {
    const sallary = 1000;
    const str = "5";
    console.log(parseInt(str));
    // console.log(parseInt(sallary))
}, 2000);
// 7 - object
function passCord(coord) {
    console.log("coord x: " + coord.x);
    console.log("coord y: " + coord.y);
}
const obj = {
    x: 200,
    y: 300
};
passCord(obj);
// 8, 9 - object optional and optional validation - early return
function hello(name, age) {
    if (age) {
        return `i'm ${name} have ${age} age`;
    }
    return `i'm ${name}`;
}
console.log(hello("leandro", 21));
console.log(hello("leandro"));
// 10 - Union Type |
let union = "test";
union = "test";
union = 2;
// union = true
const arrayUnion = ["a", 1];
const arrayUnion2 = ["a", 1];
// 11 - advanced union types
function showUserRole(role) {
    if (typeof role == "boolean") {
        return "block";
    }
    return "admin";
}
console.log(showUserRole(false));
console.log(showUserRole("admin"));
const id = 5;
const newCords = {
    x: 5,
    y: 8,
    z: 9
};
function showCords(obj) {
    console.log(obj.x);
    console.log(obj.y);
    console.log(obj.z);
}
/*
type y = {
  y: number
}
*/
// 15 - literal types
let test;
// test = 1
function showDirection(dir) {
}
//showDirection("seila")
showDirection("right");
// 16 - non null assertion operators !
//const text = document.getElementById("test")
//console.log(text!.innerText)
// 17 - bigint
let bigint;
bigint = 1000n;
// 18 - symbol
let symbolA = Symbol("a");
let symbolB = Symbol("a");
console.log(symbolA === symbolB);
console.log(symbolA == symbolB);
