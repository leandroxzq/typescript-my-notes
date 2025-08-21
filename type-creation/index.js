// 1 - generics
function showData(arg) {
    return "the data is: ".concat(arg);
}
showData("test");
showData(1);
console.log(showData(true));
// 2 - contrains in generics
function showProductName(obj) {
    return "the product name is: ".concat(obj.name);
}
var product = {
    name: "Laptop",
    color: "black",
};
var product2 = {
    wheels: 4,
};
console.log(showProductName(product));
var myCar = {
    name: "Fusca",
    wheels: 4,
    engine: true,
    color: "blue",
};
var myPen = {
    name: "Bic",
    wheels: false,
    engine: false,
    color: "red",
};
console.log(myCar);
console.log(myPen);
// 4 - type parameters
function getSomeKey(obj, key) {
    return "The key is: ".concat(String(key), " and the value is: ").concat(obj[key]);
}
var server = {
    hd: "2TB",
    ram: "32GB",
    cpu: "2.9GHz",
};
getSomeKey(server, "hd");
function showCarName(obj, name) {
    return "The character's ".concat(name, " is: ").concat(obj[name]);
}
function showAge(obj, age) {
    return "The character's ".concat(age, " is: ").concat(obj[age]);
}
var myCharacter = {
    name: "John",
    age: 30,
    hasDriverLicense: true,
};
console.log(showCarName(myCharacter, "name"));
console.log(showAge(myCharacter, "age"));
// 6 - typeof type operator
var userName = "John";
var userName2 = "Doe";
var userName4 = "Doe"; // This is valid since x is of type string
var myTruck = 10000; // This is valid since myTruck is of type number
var someVar = 123; // This is valid since B extends A, so myType is number
var testing = "custom-text";
