"use strict";
// narrowing is a tech usage by typescript to aid in verification types in compilation time
// 1 - type guard
function sum(a, b) {
    if (typeof a === "string" && typeof b === "string") {
        console.log(parseFloat(a) + parseFloat(b));
    }
    else if (typeof a === "number" && typeof b === "number") {
        console.log(a + b);
    }
    else {
        console.log("Error");
    }
}
sum("4", "5");
sum(10, 5);
sum("20", 5);
// 2 - check data. truthy and falsy
function operations(arr, operation) {
    if (operation) {
        if (operation === "sum") {
            const sum = arr.reduce((i, total) => i + total, 0);
            console.log(sum);
        }
        else if (operation === "multiply") {
            const sum = arr.reduce((i, total) => i * total);
            console.log(sum);
        }
        else {
            console.log("Error");
        }
    }
    else {
        console.log("Error");
    }
}
operations([2, 3, 4]);
operations([2, 3, 4], "sum");
operations([2, 3, 4], "multiply");
// 3 - instanceof
class User {
    constructor(name) {
        this.name = name;
    }
}
class SuperUser extends User {
    constructor(name) {
        super(name);
    }
}
const jhon = new User("Jhon");
const paul = new SuperUser("Paul");
console.log(jhon);
console.log(paul);
function userGreeting(user) {
    if (user instanceof SuperUser) {
        console.log(`Hello ${user.name}, Super user`);
    }
    else if (user instanceof User) {
        console.log(`Hello ${user.name}`);
    }
}
userGreeting(jhon);
userGreeting(paul);
// 4 - operator in
class Dog {
    constructor(name, breed) {
        this.name = name;
        if (breed) {
            this.breed = breed;
        }
    }
    // class method
    showDogDetails() {
        if (this.breed) {
            console.log(`${this.name} é um ${this.breed}`);
        }
        else {
            console.log(`${this.name} é um cão sem raça definida`);
        }
    }
}
// function
function showDogDetails2(dog) {
    if ("breed" in dog) {
        console.log(`${dog.name} é um ${dog.breed}`);
    }
    else {
        console.log(`${dog.name} é um cão sem raça definida`);
    }
}
const turca = new Dog("Turca");
const bob = new Dog("Bob", "Pastor Alemão");
showDogDetails2(turca);
showDogDetails2(bob);
