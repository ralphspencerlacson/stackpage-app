import { defineEntries } from '../../content'

export const entries = defineEntries('Data Types', [
  {
    id: 'javascript-data-types-primitives',
    title: 'Identify primitive values',
    explanation: 'JavaScript has seven primitive types: string, number, boolean, undefined, null, bigint, and symbol.',
    syntax: 'typeof value',
    code: `console.log(typeof 'tea', typeof 3, typeof true);
console.log(typeof undefined, typeof 10n, typeof Symbol('id'));
console.log(null === null);`,
    output: 'string number boolean\nundefined bigint symbol\ntrue',
    pitfall: 'typeof returns a string. null is a primitive even though typeof null returns "object" for historical reasons.',
    details: 'Primitive values are immutable: operations produce new values rather than editing them in place. BigInt represents integers beyond the safe Number range, while each Symbol() call produces a unique value useful as an object key. null commonly means intentionally absent; undefined commonly means not supplied.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures#primitive_values',
    keywords: ['primitive', 'typeof', 'string', 'boolean', 'bigint', 'symbol'],
    exercise: 'Log typeof 3.5 and typeof false, then explain why integers and decimals share a type.',
    compatibility: 'BigInt literals require ES2020; Symbol requires ES2015. Both are within ES2022.',
  },
  {
    id: 'javascript-data-types-type-checks',
    title: 'Distinguish null, arrays, and objects',
    explanation: 'Use a direct null comparison and Array.isArray instead of relying on typeof alone.',
    syntax: `value === null;
Array.isArray(value);
typeof value`,
    code: `const list = ['tea'];
const item = { name: 'tea' };
console.log(typeof null, typeof list, typeof item);
console.log(null === null);
console.log(Array.isArray(list), Array.isArray(item));
console.log(typeof (() => 'tea'));`,
    output: 'object object object\ntrue\ntrue false\nfunction',
    pitfall: 'typeof value === "object" does not prove that value is a non-null plain object. Arrays also match.',
    details: 'typeof provides broad categories rather than a complete shape check. Array.isArray specifically recognizes arrays, including arrays from another realm. Functions are callable objects but typeof reports function. Validate required properties separately when accepting structured input.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray',
    keywords: ['typeof', 'null', 'Array.isArray', 'object', 'function'],
    exercise: 'Test Array.isArray([]), Array.isArray(null), and typeof undefined.',
    compatibility: 'Array.isArray is ES5; all syntax in this sample is supported by ES2022.',
  },
  {
    id: 'javascript-data-types-conversion',
    title: 'Convert input explicitly',
    explanation: 'Number, String, and Boolean convert values deliberately; operators can also coerce types implicitly.',
    syntax: `Number(value);
String(value);
Boolean(value)`,
    code: `const quantity = '3';
console.log(quantity + 1);
console.log(Number(quantity) + 1);
console.log('6' - 2);
console.log(String(42));
console.log(Boolean('false'), Boolean(''), Number(''));`,
    output: '31\n4\n4\n42\ntrue false 0',
    pitfall: 'A nonempty string such as "false" is truthy. Number("") and Number(null) are 0, so check missing input before converting.',
    details: 'With a string operand, + concatenates text, producing 31. Explicit Number conversion enables addition, while subtraction performs numeric conversion automatically. String produces text, not a printed representation of a type. Use explicit conversion at input boundaries to keep later calculations predictable.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#data_type_conversion',
    keywords: ['coercion', 'Number', 'String', 'Boolean', 'conversion'],
    exercise: 'Convert the string "12" to a number and add 5; compare with concatenating 5 first.',
    compatibility: 'Core conversion APIs; supported by ES2022 environments.',
  },
  {
    id: 'javascript-data-types-nan',
    title: 'Check failed numeric conversions',
    explanation: 'NaN is a special number value representing an invalid numeric result. Number.isNaN checks it without coercion.',
    syntax: `Number.isNaN(value);
Number.isFinite(value)`,
    code: `const price = Number('tea');
console.log(typeof price);
console.log(Number.isNaN(price), price === NaN);
console.log(Number.isNaN('tea'));
console.log(Number.isFinite(12), Number.isFinite(Infinity));`,
    output: 'number\ntrue false\nfalse\ntrue false',
    pitfall: 'NaN is not equal to itself. Number.isNaN("tea") is false because the string has not been converted to a number.',
    details: 'Converting tea fails and yields NaN, not an exception. Number.isNaN recognizes that value; equality does not. Number.isFinite rejects both NaN and infinities without converting strings. After validating that input is present, conversion followed by a finite check is useful for ordinary numeric amounts.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN',
    keywords: ['NaN', 'Number.isNaN', 'Number.isFinite', 'Infinity'],
    exercise: 'Replace "tea" with "12" and predict which checks change.',
    compatibility: 'Number.isNaN and Number.isFinite require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-data-types-numeric-limits',
    title: 'Know Number precision and BigInt boundaries',
    explanation: 'Number uses binary floating-point; BigInt stores exact integers but is a separate numeric type.',
    syntax: `number.toFixed(digits);
Number.isSafeInteger(value);
123n`,
    code: `console.log(0.1 + 0.2 === 0.3);
console.log((0.1 + 0.2).toFixed(2));
console.log(Number.isSafeInteger(9007199254740991));
console.log(String(9007199254740991n + 2n));
console.log(String(5n / 2n));`,
    output: 'false\n0.30\ntrue\n9007199254740993\n2',
    pitfall: 'toFixed returns a string, not a more precise number. Do not mix Number and BigInt operands in arithmetic; BigInt division truncates toward zero.',
    details: 'Binary floating-point cannot represent every decimal fraction exactly, so direct equality can surprise you after arithmetic. Number integers are safe through 2^53 - 1. BigInt avoids integer precision loss, but cannot represent fractions. For simple currency arithmetic, integer minor units can avoid many decimal rounding surprises.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#operators',
    keywords: ['precision', 'floating-point', 'BigInt', 'toFixed', 'safe integer'],
    exercise: 'Calculate 7n / 2n and display it using String; compare with 7 / 2.',
    compatibility: 'BigInt is ES2020; Number.isSafeInteger is ES2015. Supported by ES2022.',
  },
])
