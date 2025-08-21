// Importing the default export from the greet module

import importGreet from "./greet";

importGreet();

// Importing a named export from the variable module

import { x } from "./variable";

console.log(`The value of x is: ${x}`);

// Importing multiple named exports from the multiple module

import { z, b, multiple } from "./multiple";

console.log(`The value of z from multiple module is: ${z}`);
console.log(`The value of b from multiple module is: ${b}`);
console.log(multiple());

// alias importing

import { x as aliasX } from "./variable";
console.log(`The value of aliasX is: ${aliasX}`);

// importing everything from a module

import * as MultipleModule from "./multiple";

console.log(MultipleModule);
console.log(`Accessing z from MultipleModule: ${MultipleModule.z}`);
console.log(`Accessing b from MultipleModule: ${MultipleModule.b}`);

// importing types

import { Human } from "./types";

const person: Human = {
  name: "Alice",
  age: 30,
};

console.log(`Person's name is ${person.name} and age is ${person.age}`);
