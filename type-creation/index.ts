// 1 - generics

function showData<T>(arg: T): string {
	return `the data is: ${arg}`
}

showData("test")
showData(1)
console.log(showData(true))

// 2 - contrains in generics

function showProductName<T extends { name: string }>(obj: T) {
	return `the product name is: ${obj.name}`
}

const product = {
	name: "Laptop",
	color: "black",
}

const product2 = {
	wheels: 4,
}

console.log(showProductName(product))
// showProductName(product2) // Error: Property 'name' is missing in type '{ wheels: number; }' but required in type '{ name: string; }'.

// 3 - interfaces with generics

interface myObject<T, U, Q> {
	name: string
	wheels: T
	engine: U
	color: Q
}

type car = myObject<number, boolean, string>
type pen = myObject<boolean, boolean, string>

const myCar: car = {
	name: "Fusca",
	wheels: 4,
	engine: true,
	color: "blue",
}

const myPen: pen = {
	name: "Bic",
	wheels: false,
	engine: false,
	color: "red",
}

console.log(myCar)
console.log(myPen)

// 4 - type parameters

function getSomeKey<T, K extends keyof T>(obj: T, key: K) {
	return `The key is: ${String(key)} and the value is: ${obj[key]}`
}

const server = {
	hd: "2TB",
	ram: "32GB",
	cpu: "2.9GHz",
}

getSomeKey(server, "hd")

// 5 - keyof type operator

type Charecter = {
	name: string
	age: number
	hasDriverLicense: boolean
}

type C = keyof Charecter

function showCarName(obj: Charecter, name: C): string {
	return `The character's ${name} is: ${obj[name]}`
}

function showAge(obj: Charecter, age: C): string {
	return `The character's ${age} is: ${obj[age]}`
}

const myCharacter: Charecter = {
	name: "John",
	age: 30,
	hasDriverLicense: true,
}

console.log(showCarName(myCharacter, "name"))
console.log(showAge(myCharacter, "age"))

// 6 - typeof type operator

const userName: string = "John"

const userName2: typeof userName = "Doe"
// const userName3: typeof userName = 123 // Error: Type 'number' is not assignable to type 'string

type name = typeof userName

const userName4: name = "Doe" // This is valid since x is of type string

// 7 - indexed access types

type Truck = {
	km: number
	kg: number
	description: string
}

type TruckKm = Truck["km"]

const myTruck: TruckKm = 10000 // This is valid since myTruck is of type number
// const myTruck2: TruckKm = "10000"; // Error: Type 'string' is not assignable to type 'number'

// 8 - conditional expression types

interface A {}

interface B extends A {}

interface Teste {
	showName(): string
}

type myType = B extends A ? number : string

const someVar: myType = 123 // This is valid since B extends A, so myType is number
// const someVar2: myType = "Hello" // Error: Type 'string' is not assignable to type 'number'

type myType2 = Teste extends { showName(): string } ? string : boolean

// Template literal type

type testA = "text"

type customType = `custom-${testA}`

const testing: customType = "custom-text"

type a1 = "Testing"
type a2 = "Union"

type a3 = `${a1}-${a2}`
