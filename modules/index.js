"use strict";
// Importing the default export from the greet module
Object.defineProperty(exports, "__esModule", { value: true });
var greet_1 = require("./greet");
(0, greet_1.default)();
// Importing a named export from the variable module
var variable_1 = require("./variable");
console.log("The value of x is: ".concat(variable_1.x));
// Importing multiple named exports from the multiple module
var multiple_1 = require("./multiple");
console.log("The value of z from multiple module is: ".concat(multiple_1.z));
console.log("The value of b from multiple module is: ".concat(multiple_1.b));
console.log((0, multiple_1.multiple)());
// alias importing
var variable_2 = require("./variable");
console.log("The value of aliasX is: ".concat(variable_2.x));
// importing everything from a module
var MultipleModule = require("./multiple");
console.log(MultipleModule);
console.log("Accessing z from MultipleModule: ".concat(MultipleModule.z));
console.log("Accessing b from MultipleModule: ".concat(MultipleModule.b));
var person = {
    name: "Alice",
    age: 30,
};
console.log("Person's name is ".concat(person.name, " and age is ").concat(person.age));
