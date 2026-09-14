import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-const-and-let',
    topic: 'Variables and Data Types',
    title: 'Store a name and update an age',
    explanation: 'A variable gives a value a name. Use const when you will not assign a new value, and let when the value needs to change.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const name = 'Ada'; // const keeps this variable assigned to the same value.
let age = 12; // let allows a new value later.
age = age + 1; // = stores the result on the right in the variable on the left.
console.log(name);
console.log(age);`,
    output: 'Ada\n13',
    pitfall: 'Assigning a new value to a const variable causes an error. For objects, const prevents replacement of the object, not changes to its properties.',
    details: '1. const name stores the text Ada; quotes mark text and are not printed. 2. let age stores the number 12. 3. age + 1 calculates 13, and = stores it back in age. 4. The two console.log calls print Ada and then 13 on separate lines.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const',
  },
  {
    id: 'javascript-types-and-conversion',
    topic: 'Variables and Data Types',
    title: 'Turn a text price into a number',
    explanation: 'Text such as \'10\' is a string, not a number. Use typeof to check a type and Number to convert numeric text before adding.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `const priceText = '10';
const price = Number(priceText); // Number converts numeric text to a number.
console.log(typeof priceText); // typeof reports the type of a value.
console.log(typeof price);
console.log(price + 2);
const invalidPrice = Number('ten'); // Non-numeric text becomes NaN.
console.log(Number.isNaN(invalidPrice));`,
    output: 'string\nnumber\n12\ntrue',
    pitfall: 'Adding to text joins it: \'10\' + 2 gives \'102\', not 12. Number(\'\') gives 0, so check for empty text separately if a price is required.',
    details: '1. priceText holds a string because 10 is in quotes. 2. Number(priceText) creates the number 10. 3. typeof prints string and then number. 4. price + 2 adds two numbers and prints 12. 5. Number cannot convert ten, so it returns NaN (Not a Number). Number.isNaN checks for this result and prints true.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures',
  },
]
