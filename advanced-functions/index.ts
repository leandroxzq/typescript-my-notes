// 1 - void (nothing return)

function withoutReturn(): void {
	console.log("This function not have return")
	// return 1
}

withoutReturn()

// 2 - callback

function greeting2(name: string): string {
	return `Olá ${name}`
}

function preGreeting(f: (name: string) => string, userName: string) {
	console.log("function")

	const greet = f(userName)

	console.log(greet)
}

preGreeting(greeting2, "Leandro")

// 3 - generic function

function fristElement<T>(arr: T[]): T {
	return arr[0]
}

console.log(fristElement([1, 2, 3]))
console.log(fristElement(["a", "b", "c"]))
// console.log(fristElement("teste")

function merge<U extends object, V extends object>(obj1: U, obj2: V): U & V {
	return { ...obj1, ...obj2 }
}

const result = merge({ name: "Leandro" }, { age: 21 })
console.log(result)

// 4 - constraints

function biggestNumber<T extends number | string>(a: T, b: T): T {
	let biggest: T

	if (+a > +b) {
		biggest = a
	} else {
		biggest = b
	}

	return biggest
}

console.log(biggestNumber(5, 4))
console.log(biggestNumber("5", "12"))

// 5 - type argument

function mergeArrays<T>(arr1: T[], arr2: T[]) {
	return arr1.concat(arr2)
}

console.log(mergeArrays<number | string>(["a", "b", "c"], [1, 2, 3]))

// 6 - parameters optional

function modernGreeting(name: string, greet?: string) {
	if (greet) {
		return `Olá ${greet} ${name}`
	}

	return `Olá ${name}`
}

console.log(modernGreeting("Matheus"))
console.log(modernGreeting("Leo", "Dr."))

// 7 - parameters default

function soma2(x: number, y = 10): number {
	return x + y
}

console.log(soma2(10))
console.log(soma2(10, 5))

// 8 - unknown

const doSomething = (x: unknown) => {
	if (Array.isArray(x)) {
		console.log(x[0])
	} else if (typeof x === "number") {
		console.log("x e um número")
	}
}

doSomething([1, 2, 3])
doSomething(5)

// 9 - never

function showErrorMessage(msg: string): never {
	throw new Error(msg)
}

// showErrorMessage("Algum error!")

// 10 - rest operator

function sumAll(...n: number[]) {
	return n.reduce((number, sum) => number + sum, 0)
}

console.log(sumAll(1, 2, 3, 4))

// 11 - destructuring

// using interface

interface Product {
	name: string
	price: number
}

function showProducts({ name, price }: Product): string {
	return `${name} ${price}`
}

// normal

function showProducts2({
	name,
	price,
}: {
	name: string
	price: number
}): string {
	return `${name} ${price}`
}

console.log(showProducts({ name: "leandro", price: 5 }))
