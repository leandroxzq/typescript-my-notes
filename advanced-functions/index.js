"use strict";
// 1 - void (nothing return)
function withoutReturn() {
    console.log("This function not have return");
    // return 1
}
withoutReturn();
// 2 - callback
function greeting(name) {
    return `Olá ${name}`;
}
function preGreeting(f, userName) {
    console.log("function");
    const greet = f(userName);
    console.log(greet);
}
preGreeting(greeting, "Leandro");
// 3 - generic function
function fristElement(arr) {
    return arr[0];
}
console.log(fristElement([1, 2, 3]));
console.log(fristElement(["a", "b", "c"]));
// console.log(fristElement("teste")
function merge(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const result = merge({ name: "Leandro" }, { age: 21 });
console.log(result);
// 4 - constraints
function biggestNumber(a, b) {
    let biggest;
    if (+a > +b) {
        biggest = a;
    }
    else {
        biggest = b;
    }
    return biggest;
}
console.log(biggestNumber(5, 4));
console.log(biggestNumber("5", "12"));
// 5 - type argument
function mergeArrays(arr1, arr2) {
    return arr1.concat(arr2);
}
console.log(mergeArrays(["a", "b", "c"], [1, 2, 3]));
// 6 - parameters optional
function modernGreeting(name, greet) {
    if (greet) {
        return `Olá ${greet} ${name}`;
    }
    return `Olá ${name}`;
}
console.log(modernGreeting("Matheus"));
console.log(modernGreeting("Leo", "Dr."));
// 7 - parameters default
function soma2(x, y = 10) {
    return x + y;
}
console.log(soma2(10));
console.log(soma2(10, 5));
// 8 - unknown
const doSomething = (x) => {
    if (Array.isArray(x)) {
        console.log(x[0]);
    }
    else if (typeof x === "number") {
        console.log("x e um número");
    }
};
doSomething([1, 2, 3]);
doSomething(5);
// 9 - never
function showErrorMessage(msg) {
    throw new Error(msg);
}
// showErrorMessage("Algum error!")
// 10 - rest operator
function sumAll(...n) {
    return n.reduce((number, sum) => number + sum, 0);
}
console.log(sumAll(1, 2, 3, 4));
function showProducts({ name, price }) {
    return `${name} ${price}`;
}
// normal
function showProducts2({ name, price }) {
    return `${name} ${price}`;
}
console.log(showProducts({ name: "leandro", price: 5 }));
