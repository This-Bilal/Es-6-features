import defaultFn, { addFn, subtractFn } from "./math.js"
import log, {value, fruitFn} from "./main.js"
// Note: importing fisrt named value or function has to be in curly braces.

// Note: import is being done at the top while export is being done at the bottom.

// Importing the other way of exporting with default.
// import defaultFn { addFn, subtractFn } from "./math.js"
// Template literals, modules, and class

// Template literals: these are strings defined with backticks (`) that allows us to embed variables, expressions, and even create multi-line string easily.

// 1. Basic strings

let greeting = `Hello world`
console.log(greeting);

// 2. String interpolation 

let name = `Rodiyat`
let age = 10

let message = `my name is ${name}, and i am ${age} years old`

console.log(message);

let a = 10
let b = 15

let sum = `The sum of ${a} and ${b} is ${a + b}`
console.log(sum);

// 3. Multi-line strings: Write strings accross multiple lines without using \n

let poem = `Roses are red
Violets are blue
Template literals 
Make coding smooth too`

console.log(poem);

let html = `<h3>Hello ${name}!</h3>`
document.body.innerHTML = html
console.log(html);
// Example above is the combination of DOM and interpolation.

let product = 'Laptop'
let price = 200
console.log(`
Product: ${product}
Item: $${price}`);


// JS Modules: It is a way to organize code into separate, reusable files that can import and export functionality.

console.log(addFn(2, 3));
console.log(subtractFn(2, 3)); 

console.log(log(`Hello ${name}!`));

defaultFn("Michael")

console.log(value);

fruitFn()



// Class: This is a blueprint / template for creating objects with shared properties and methods.

// The constructor method is called automatically when a new object is created.

// Methods: are the functions defined inside class that describes behaviour. 

class Car {
    constructor(name, year) {
        this.name = name
        this.year = year
    }
    
    drive () {
        return `He owns a ${this.name} created in year ${this.year}`
    }
}

const myCar = new Car("Toyota", 2020)
console.log(myCar);
console.log(myCar.drive());
// Note: The drive in there is a method.


class Rectangle {
    constructor(height, width) {
        this.height = height
        this.width = width
    }

    area() {
        return this.height * this.width
    }
}

const result = new Rectangle(10, 20)
console.log(result);
console.log(result.area());


// Inheritance: One class can extend another, reusing and customizing functionality.

class Animal {
    constructor(name, sound) {
        this.name = name
        this.sound = sound
    }

    speak() {
        return `A ${this.name} ${this.sound}`
    }
}

class Goat extends Animal {
    speak() {
        console.log(`This is a ${this.name} and it ${this.sound}`);
    }
}

const goat = new Goat("Goat", "Bleats")
console.log(goat)
goat.speak()

class Parent {
    constructor(father, mother) {
        this.father = father
        this.mother = mother
    }

    parent() {
        return `Father: ${this.father},
        Mother: ${this.mother}`
    }
}

const parentObj = new Parent("Bob", "Alice")
console.log(parentObj);

// Adding new property to the initial with inheritance
class Child extends Parent {
    constructor(father, mother, me) {
        super(father, mother)
        this.me = me
    }

    family() {
        return `My father's name is ${this.father}, my mother's ${this.mother} and my name is ${this.me}`
    }
}

const childObj = new Child("Bob", "Alice", "John")
console.log(childObj.family());

class Fruit {
    constructor(fruit) {
        this.myFruit = fruit
    }

    fruit() {
        return `I so much love ${this.myFruit}`
    }
}

const fruitObj = new Fruit('watermelon')
console.log(fruitObj);
console.log(fruitObj.fruit());

