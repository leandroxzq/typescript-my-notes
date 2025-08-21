// 1 - Interface

interface Product {
	name: string
	price: number
	isAvailable: boolean
}

function showProductDetails(product: Product): string {
	return `Product Name: ${product.name}, Price: $${product.price}, Available: ${product.isAvailable}`
}

console.log(
	showProductDetails({ name: "Laptop", price: 999.99, isAvailable: true })
)

// 2 - Interface with optional properties

interface User2 {
	email: string
	role?: string // Optional property
}

function showUserDetails(user: User2) {
	console.log(`User Email: ${user.email}`)
	if (user.role) {
		console.log(`User Role: ${user.role}`)
	} else {
		console.log("User Role: Not specified")
	}
}

const user1: User2 = {
	email: "exemplo@gmail.com",
}

showUserDetails(user1)

// 3 - Interface with readonly properties
interface Car {
	brand: string
	readonly wheels: number // Readonly property
}

const fusca: Car = {
	brand: "Volkswagen",
	wheels: 4,
}

console.log(fusca)

// fusca.wheels = 5
// This will cause an error because wheels is readonly

// 4 - Interface with index signatures

interface Coordinates {
	[index: string]: number // Index signature
}

let coords: Coordinates = {
	x: 10,
}

coords.y = 10
coords["z"] = 20
console.log(coords)

// 5 - Interface extending another interface

interface Human {
	name: string
	age: number
}

interface SuperHuman extends Human {
	superpower: string[]
}

const matheus: Human = {
	name: "Matheus",
	age: 30,
}

const Goku: SuperHuman = {
	name: "Goku",
	age: 40,
	superpower: ["Kamehameha", "Super Saiyan"],
}

console.log(Goku.superpower[1])

// 6 - Intersection types

interface Character {
	name: string
}

interface Gun {
	type: string
	caliber: number
}

type HumanWithGun = Character & Gun // Intersection type

const soldier: HumanWithGun = {
	name: "John",
	type: "Rifle",
	caliber: 5.56,
}

console.log(soldier)

// 7 - Readonly array

let myArray: ReadonlyArray<string> = ["Maça", "Banana", "Laranja"] // Readonly array

// myArray[0] = "Pera" // This will cause an error because the array is readonly

myArray = myArray.map((item) => {
	return `Fruta ${item}`
}) // You can still map over it

console.log(myArray)

// 8 - Tuples
let myTuple: [string, number] = ["Matheus", 30] // Tuple
myTuple = ["João", 25] // You can change the values, but the types must match
console.log(myTuple)

// 9 - Tuples readonly
function showNumber(numbers: readonly [number, number]): void {
	// numbers[0] = 100 // This will cause an error because the tuple is readonly
	console.log(`First number: ${numbers[0]}, Second number: ${numbers[1]}`)
}

showNumber([10, 20]) // You can pass a readonly tuple
// showNumber([10, 20, 30]) // This will cause an error because the tuple has a fixed length
