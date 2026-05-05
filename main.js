// Default exports

// Note: import is being done at the top while export is being done at the bottom.

const log = (msg) => {
    return msg
};

export default log;

export const value = 20

import {fruit} from "./math.js"

export function fruitFn () {
    console.log(`I love ${fruit}`);
}