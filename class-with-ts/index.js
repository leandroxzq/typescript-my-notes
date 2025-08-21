// 1 - fields in class
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var User2 = /** @class */ (function () {
    function User2() {
    }
    return User2;
}());
var leo = new User2();
leo.name = "Leonardo";
leo.age = 30;
// leo.job = "Developer" // This will cause an error because 'job' is not defined in the class
// 2 - constructor in class
var NewUser = /** @class */ (function () {
    function NewUser(name, age) {
        this.name = name;
        this.age = age;
    }
    return NewUser;
}());
var joao = new NewUser("Joao", 25);
// const joao2 = new NewUser("Joao") // This will cause an error because 'age' is required in the constructor
// 3 - readonly properties in class
var Car = /** @class */ (function () {
    function Car(name) {
        this.wheels = 4;
        this.name = name;
    }
    return Car;
}());
var fusca2 = new Car("Fusca");
// fusca.wheels = 5 // This will cause an error because 'wheels' is readonly
// 4 - Herarchy and superclass in class
var Machine = /** @class */ (function () {
    function Machine(name) {
        this.name = name;
    }
    return Machine;
}());
var trator = new Machine("Trator");
var KillerMachine = /** @class */ (function (_super) {
    __extends(KillerMachine, _super);
    function KillerMachine(name, weapon) {
        var _this = _super.call(this, name) || this;
        _this.guns = weapon;
        return _this;
    }
    return KillerMachine;
}(Machine));
var detroyer = new KillerMachine("Destroyer", "Laser");
// 5 - methods in class
var Dwarf = /** @class */ (function () {
    function Dwarf(name) {
        this.name = name;
    }
    Dwarf.prototype.greeting = function () {
        console.log("Hi stranger");
    };
    return Dwarf;
}());
var jimmy = new Dwarf("Jimmy");
jimmy.greeting(); // Output: Hello, my name is Jimmy
// 6 - this keyword in class
var Truck5 = /** @class */ (function () {
    function Truck5(model, hp) {
        this.model = model;
        this.hp = hp;
    }
    Truck5.prototype.showDetails = function () {
        console.log("Model: ".concat(this.model, ", HP: ").concat(this.hp));
    };
    return Truck5;
}());
var volvo = new Truck5("Volvo FH", 500);
volvo.showDetails(); // Output: Model: Volvo FH, HP: 500
// 7 - getters
var Person = /** @class */ (function () {
    function Person(name, surname) {
        this.name = name;
        this.surname = surname;
    }
    Object.defineProperty(Person.prototype, "fullName", {
        get: function () {
            return "".concat(this.name, " ").concat(this.surname);
        },
        enumerable: false,
        configurable: true
    });
    return Person;
}());
var person = new Person("John", "Doe");
person.fullName; // Output: "John Doe"
// 8 - setters
var Coords = /** @class */ (function () {
    function Coords() {
    }
    Object.defineProperty(Coords.prototype, "fillX", {
        set: function (x) {
            if (x === 0) {
                throw new Error("X cannot be zero");
            }
            this.x = x;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Coords.prototype, "fillY", {
        set: function (y) {
            if (y === 0) {
                throw new Error("Y cannot be zero");
            }
            this.y = y;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Coords.prototype, "getCoords", {
        get: function () {
            return "X: ".concat(this.x, ", Y: ").concat(this.y);
        },
        enumerable: false,
        configurable: true
    });
    return Coords;
}());
var myCoords = new Coords();
myCoords.fillX = 10;
myCoords.fillY = 20;
console.log(myCoords.getCoords); // Output: "X: 10, Y: 20"
