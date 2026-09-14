import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-named-module-exports',
    topic: 'Modules',
    title: 'Share named exports across files',
    explanation: 'Export selected bindings from one module and import them by name in another. An import alias can make a name clearer at its call site.',
    context: 'Multi-file example: create math.mjs and main.mjs in the same directory using the labeled sections, then run node main.mjs with Node.js 22+. The .mjs extension enables ES modules without package.json setup.',
    code: `// math.mjs
export const taxRate = 0.2;
export function addTax(amount) {
  return amount * (1 + taxRate);
}

// main.mjs
import { addTax as totalWithTax, taxRate } from './math.mjs';
console.log(taxRate);
console.log(totalWithTax(10));`,
    output: '0.2\n12',
    pitfall: 'The labeled sections belong in separate files, not one pasted script. Relative Node.js ES module imports need the file extension.',
    details: 'Named imports must match exported names before aliasing. Module bindings are scoped to the module, modules use strict mode, and imported bindings cannot be reassigned by the importing module.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import',
  },
  {
    id: 'javascript-dynamic-module-import',
    topic: 'Modules',
    title: 'Load a default export on demand',
    explanation: 'import() returns a promise for a module namespace object. Its default property contains the default export, which can be extracted after awaiting the load.',
    context: 'Multi-file example: create formatter.mjs and main.mjs in the same directory using the labeled sections. Run node main.mjs with Node.js 22+; top-level await is supported in ES modules.',
    code: `// formatter.mjs
export default function formatName(name) {
  return name.trim().toUpperCase();
}

// main.mjs
try {
  const { default: formatName } = await import('./formatter.mjs');
  console.log(formatName('  Ada  '));
} catch (error) {
  console.error('Module load failed: ' + error.message);
}`,
    output: 'ADA',
    pitfall: 'Dynamic import is asynchronous, so the namespace is not available until the promise fulfills. A missing file or module evaluation error rejects the promise.',
    details: 'Static imports describe dependencies up front; dynamic imports can occur inside branches or functions. A successfully loaded module is normally cached by its resolved identity, so repeated imports do not normally rerun its body.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import',
  },
]
