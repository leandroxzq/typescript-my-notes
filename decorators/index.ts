// example

function MyDecorator() {
  console.log("init decorator");
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("executing decorator");
    console.log(target);
    console.log(propertyKey);
    console.log(descriptor);
  };
}

class MyDecoratorsClass {
  @MyDecorator()
  testing() {
    console.log("Finished testing method in MyDecoratorsClass");
  }
}

const instance = new MyDecoratorsClass();
instance.testing(); // Output: Testing method in MyDecoratorsClass

// multi decorators

function a() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("executing a decorator");
  };
}

function h() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    console.log("executing h decorator");
  };
}

class MyDecoratorsClass2 {
  @a() // second decorator executed
  @h() // frist decorator executed
  testing() {
    console.log("Finished testing method in MyDecoratorsClass2");
  }
}

const instance2 = new MyDecoratorsClass2();
instance2.testing(); // Output: Finished testing method in MyDecoratorsClass2

// class decorator

function ClassDecorator(constructor: Function) {
  console.log("ClassDecorator executed");
  console.log(constructor);
  if (constructor.name === "UserDecorator") {
    console.log("UserDecorator class detected");
  }
}

@ClassDecorator
class UserDecorator {
  name;
  constructor(name: string) {
    this.name = name;
  }
}

const user = new UserDecorator("John Doe");
console.log(user);

// Method decorator

function enumerable2(value: boolean) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    descriptor.enumerable = value;
  };
}

class MachineClass {
  name;

  constructor(name: string) {
    this.name = name;
  }

  @enumerable2(true)
  showName() {
    console.log(this);
    console.log(`Machine name is: ${this.name}`);
  }
}

const machine = new MachineClass("Excavator");
machine.showName(); // Output: Machine name is: Excavator

// Accessor decorator

class MosterClass {
  name?;
  age?;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  @enumerable2(false)
  get showname() {
    return this.name;
  }

  get showage() {
    return this.age;
  }
}

const chamander = new MosterClass("Chamber", 20);
console.log(chamander); // Output: Chamber

// property decorator

function formatNumber() {
  return function (target: Object, propertyKey: string) {
    let value: string;

    const getter = function () {
      return value;
    };

    const setter = function (newValue: string) {
      value = newValue.padStart(5, "0");
    };

    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
    });
  };
}

class ID2 {
  @formatNumber()
  id;

  constructor(id: string) {
    this.id = id;
  }
}

const idInstance = new ID2("12345");
console.log(idInstance); // Output: ID { id: '12345' }
