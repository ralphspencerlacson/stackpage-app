import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-generic-first-element',
    topic: 'Generics',
    title: 'Preserve the element type in a reusable function',
    explanation: 'A generic type parameter connects the input type to the output type. Unlike any, it preserves information while still requiring you to handle an empty array.',
    context: 'Standalone main.ts with --strict --target ES2022; also safe under --noUncheckedIndexedAccess. Run the emitted file with Node.js.',
    code: `function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const word = first(['Ada', 'Lin']);
const number = first([10, 20]);
console.log(word?.toUpperCase() ?? 'Empty');
console.log(number?.toFixed(1) ?? 'Empty');
console.log(first<string>([]) ?? 'Empty');`,
    output: 'ADA\n10.0\nEmpty',
    pitfall: 'Returning T without undefined would promise an element even for an empty array. A generic does not guarantee that input data is present.',
    details: 'T is inferred as string or number for the populated arrays. The empty array call supplies T explicitly. readonly accepts mutable or readonly arrays without permitting mutation inside first.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics',
  },
  {
    id: 'typescript-constrained-property-access',
    topic: 'Generics',
    title: 'Constrain a key to properties that exist',
    explanation: 'A generic constraint limits allowed type arguments. K extends keyof T makes a key correspond to a real property, and T[K] preserves that property value type.',
    context: 'Standalone main.ts under --strict --target ES2022, compiled to CommonJS and run in Node.js.',
    code: `function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const book = { title: 'Type Notes', pages: 120 };
console.log(getProperty(book, 'title').toUpperCase());
console.log(getProperty(book, 'pages').toFixed(0));
// getProperty(book, 'price'); // TS2345: price is not a key of book.`,
    output: 'TYPE NOTES\n120',
    pitfall: 'Accepting an arbitrary string key loses the guarantee that the property exists. Do not assert external strings to keyof T without checking them.',
    details: 'For this book, keyof T is "title" | "pages". The return type becomes string for title and number for pages; no cast is needed in the implementation.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints',
  },
]
