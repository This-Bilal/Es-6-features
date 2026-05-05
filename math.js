// Named export

// Note: import is being done at the top while export is being done at the bottom.

export const addFn = (a, b) => a + b

export const subtractFn = (a, b) => a - b



// // Another way of exporting

// const addFn = (a, b) => a + b

// const subtractFn = (a, b) => a - b

// export {addFn, subtractFn}

// exporting just a function needs no curly braces, curly braces will be needed when exporting more than one.

// default

const defaultFn = (name) => {
    console.log(`my name is ${name}`)
}

export default defaultFn

const fruit = "apple";

export {fruit}