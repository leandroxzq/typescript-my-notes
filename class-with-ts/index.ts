// 1 - fields in class

class User2 {
  name!: string;
  age!: number;
}

const leo = new User2();
leo.name = "Leonardo";
leo.age = 30;

// 2 - constructor in class

class NewUser {
  name;
  age;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

const joao = new NewUser("Joao", 25);
// const joao2 = new NewUser("Joao") // This will cause an error because 'age' is required in the constructor

// 3 - readonly properties in class

class Car {
  name;
  readonly wheels: number = 4;

  constructor(name: string) {
    this.name = name;
  }
}

const fusca2 = new Car("Fusca");

// fusca.wheels = 5 // This will cause an error because 'wheels' is readonly

// 4 - Herarchy and superclass in class

class Machine {
  name;

  constructor(name: string) {
    this.name = name;
  }
}

const trator = new Machine("Trator");

class KillerMachine extends Machine {
  guns;

  constructor(name: string, weapon: string) {
    super(name);
    this.guns = weapon;
  }
}

const detroyer = new KillerMachine("Destroyer", "Laser");

// 5 - methods in class

class Dwarf {
  name;

  constructor(name: string) {
    this.name = name;
  }

  greeting() {
    console.log("Hi stranger");
  }
}

const jimmy = new Dwarf("Jimmy");
jimmy.greeting(); // Output: Hello, my name is Jimmy

// 6 - this keyword in class

class Truck5 {
  model;
  hp;

  constructor(model: string, hp: number) {
    this.model = model;
    this.hp = hp;
  }

  showDetails() {
    console.log(`Model: ${this.model}, HP: ${this.hp}`);
  }
}

const volvo = new Truck5("Volvo FH", 500);
volvo.showDetails(); // Output: Model: Volvo FH, HP: 500

// 7 - getters

class Person {
  name;
  surname;

  constructor(name: string, surname: string) {
    this.name = name;
    this.surname = surname;
  }

  get fullName() {
    return `${this.name} ${this.surname}`;
  }
}

const person = new Person("John", "Doe");
person.fullName; // Output: "John Doe"

// 8 - setters

class Coords {
  x!: number;
  y!: number;

  set fillX(x: number) {
    if (x === 0) {
      throw new Error("X cannot be zero");
    }
    this.x = x;
  }

  set fillY(y: number) {
    if (y === 0) {
      throw new Error("Y cannot be zero");
    }
    this.y = y;
  }

  get getCoords() {
    return `X: ${this.x}, Y: ${this.y}`;
  }
}

const myCoords = new Coords();
myCoords.fillX = 10;
myCoords.fillY = 20;
console.log(myCoords.getCoords); // Output: "X: 10, Y: 20"

// 9 - implements

interface showTitle {
  itemTitle(): string;
}

class BlogPost implements showTitle {
  title;

  constructor(title: string) {
    this.title = title;
  }

  itemTitle(): string {
    return `The title is: ${this.title}`;
  }
}

// 10 - override

class Base {
  someMethod() {
    console.log("Some method");
  }
}

class Derived extends Base {
  someMethod() {
    console.log("Testing");
  }
}

const obj10 = new Derived();
obj10.someMethod(); // Output: "Testing"

// visibility: public, protected, private

// public default

// protected inside class and subclasses

// private only inside class

// 11 - public

class Cx {
  public x = 10;
}

class D extends Cx {
  showX() {
    console.log("X: " + this.x);
  }
}

const cInstance = new Cx();
console.log(cInstance.x); // Output: 10

// 12 - protected

class E {
  protected x = 20;

  protected protectedMethod() {
    console.log("This is a protected method");
  }
}

class F extends E {
  showX() {
    console.log("X: " + this.x);
  }

  showProtectedMethod() {
    this.protectedMethod();
  }
}

const fInstance = new F();
// console.log(fInstance.x) // This will cause an error because 'x' is protected
fInstance.showX(); // Output: X: 20
// fInstance.protectedMethod() // This will cause an error because 'protectedMethod' is protected
fInstance.showProtectedMethod(); // Output: This is a protected method

// 13 - private

class PrivateClass {
  private name = "Private Name";

  showName() {
    return this.name;
  }

  private privateMethod() {
    console.log("This is a private method");
  }

  showPrivateMethod() {
    this.privateMethod();
  }
}

const privateInstance = new PrivateClass();
// console.log(privateInstance.name) // This will cause an error because 'name' is private
console.log(privateInstance.showName()); // Output: Private Name

// privateInstance.privateMethod() // This will cause an error because 'privateMethod' is private
privateInstance.showPrivateMethod(); // Output: This is a private method

//  class TestingPrivate extends PrivateClass {
//    myMethod() {
//      console.log(this.name) // This will cause an error because 'name' is private
//    }
//  }

// 14 - static members

// static members are accessed without instantiating the class

class StaticMembers {
  static prop = "I'm a static property";
  noStaticProp = "I'm a non-static property";

  static staticMethod() {
    console.log("I'm a static method");
  }
}
console.log(StaticMembers.prop); // Output: I'm a static property
// console.log(StaticMembers.noStaticProp) // This will cause an error because 'noStaticProp' is not static
StaticMembers.staticMethod(); // Output: I'm a static method

// 15 - generic class

class Item<T, U> {
  first;
  second;

  constructor(first: T, second: U) {
    this.first = first;
    this.second = second;
  }

  get ShowFirst() {
    return `First: ${this.first}`;
  }
}

const newItem = new Item("Caixa", 100);
console.log(typeof newItem.first); // Output: string

// 16 - parameter properties

class ParameterProperties {
  constructor(
    public name: string,
    private qty: number,
    protected price: number
  ) {
    this.name = name;
    this.qty = qty;
    this.price = price;
  }

  get showQty() {
    return `Qty: ${this.qty}`;
  }

  get showPrice() {
    return `Price: ${this.price}`;
  }
}

const newShirt = new ParameterProperties("Shirt", 5, 19.99);
console.log(newShirt.name); // Output: Shirt
// console.log(newShirt.qty) // This will cause an error because 'qty' is private
// console.log(newShirt.price) // This will cause an error because 'price' is

console.log(newShirt.showQty); // Output: Qty: 5
// console.log(newShirt.showPrice) // Output: Price: 19.99

// 17 - class expressions

const myClass = class<T> {
  name;

  constructor(name: T) {
    this.name = name;
  }
};

const pessoa = new myClass("Leonardo");
console.log(pessoa.name); // Output: Leonardo

// 18 - abstract class

abstract class AbstrarctClass {
  abstract showName(): void;
}

// const example = new AbstrarctClass(); This will cause an error because you cannot instantiate an abstract class

class AbstractExample extends AbstrarctClass {
  name;

  constructor(name: string) {
    super();
    this.name = name;
  }

  showName(): void {
    console.log(`The name is: ${this.name}`);
  }
}

const newObj = new AbstractExample("Test");
newObj.showName(); // Output: The name is: Test

// 20 - relation between classes

class Dogs {
  name!: string;
}

class Cat {
  name!: string;
}

const doguinho: Dogs = new Cat();
console.log(doguinho); // This is valid in TypeScript due to structural typing
