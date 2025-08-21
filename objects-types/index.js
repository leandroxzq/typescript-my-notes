// 1 - Interface
function showProductDetails(product) {
    return "Product Name: ".concat(product.name, ", Price: $").concat(product.price, ", Available: ").concat(product.isAvailable);
}
console.log(showProductDetails({ name: "Laptop", price: 999.99, isAvailable: true }));
function showUserDetails(user) {
    console.log("User Email: ".concat(user.email));
    if (user.role) {
        console.log("User Role: ".concat(user.role));
    }
    else {
        console.log("User Role: Not specified");
    }
}
var user1 = {
    email: "exemplo@gmail.com",
};
showUserDetails(user1);
var fusca = {
    brand: "Volkswagen",
    wheels: 4,
};
console.log(fusca);
var coords = {
    x: 10,
};
coords.y = 10;
coords["z"] = 20;
console.log(coords);
var matheus = {
    name: "Matheus",
    age: 30,
};
var Goku = {
    name: "Goku",
    age: 40,
    superpower: ["Kamehameha", "Super Saiyan"],
};
console.log(Goku.superpower[1]);
var soldier = {
    name: "John",
    type: "Rifle",
    caliber: 5.56,
};
console.log(soldier);
// 7 - Readonly array
var myArray = ["Maça", "Banana", "Laranja"]; // Readonly array
// myArray[0] = "Pera" // This will cause an error because the array is readonly
console.log(myArray);
myArray = myArray.map(function (item) { return item.toUpperCase(); }); // You can still map over it
console.log(myArray);
