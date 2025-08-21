// 1 - array

const lyrics: string[] = ["a", "b"]
const numbers: number[] = [1, 2, 3]

lyrics.push("c")
// number.push(1)

console.log(lyrics)

// 2 - array other sintaxe

const numbers2: Array<number> = [1, 2, 3]
const lyrics2: Array<string> = ["a", "b"]

//lyrics2.push(1)
lyrics2.push("c")

// 3 - any

let any: any = 5
any = "leandro"

const array: any[] = ["qualquer", 3]

// 4 - function parameters

const soma = (a: number, b: number) => {
  console.log(a + b)
}

soma(5, 6)

function hi(text: string) {
  console.log(text)
}

hi("hi")

// 5 - return function (): type

function returnSoma(a: number, b: number): number {
  // return `soma = ${a + b}`
  return a + b
}

returnSoma(5, 6)
// returnSoma(5, "6")

// 6 - anonymous 

setTimeout(() => {
  const sallary: number = 1000
  const str: string = "5"

  console.log(parseInt(str))
  // console.log(parseInt(sallary))
}, 2000)

// 7 - object

function passCord(coord: { x: number, y: number }) {
  console.log("coord x: " + coord.x)
  console.log("coord y: " + coord.y)
}

const obj = {
  x: 200,
  y: 300
}

passCord(obj)

// 8, 9 - object optional and optional validation - early return

function hello(name: string, age?: number) {
  if (age) {
    return `i'm ${name} have ${age} age`
  }

  return `i'm ${name}`
}

console.log(hello("leandro", 21))
console.log(hello("leandro"))

// 10 - Union Type |

let union: number | string = "test"

union = "test"
union = 2
// union = true

const arrayUnion: (string | number)[] = ["a", 1]
const arrayUnion2: Array<string | number> = ["a", 1]

// 11 - advanced union types

function showUserRole(role: boolean | string) {
  if (typeof role == "boolean") {
    return "block"
  }

  return "admin"
}

console.log(showUserRole(false))
console.log(showUserRole("admin"))

// 12 - type alias

type ID = string | numero
type numero = number

const id: ID = 5

// 13 - interface

interface point {
  x: number
  y: number
  z: number
}

const newCords: point = {
  x: 5,
  y: 8,
  z: 9
}

function showCords(obj: point) {
  console.log(obj.x)
  console.log(obj.y)
  console.log(obj.z)
}

// 14 - alias x interface 

interface x {
  x: number
}

interface x {
  y: number
}

type y = {
  x: number
}

/* 
type y = {
  y: number
} 
*/

// 15 - literal types

let test: "testando"

// test = 1

function showDirection(dir: "left" | "right") {
}

//showDirection("seila")
showDirection("right")

// 16 - non null assertion operators !

//const text = document.getElementById("test")

//console.log(text!.innerText)

// 17 - bigint

let bigint: bigint
bigint = 1000n

// 18 - symbol

let symbolA: symbol = Symbol("a")
let symbolB: symbol = Symbol("a")

console.log(symbolA === symbolB)
console.log(symbolA == symbolB)
