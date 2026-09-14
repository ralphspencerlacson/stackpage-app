import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-named-module-exports',
    topic: 'Modules',
    title: 'Export and import a runtime function',
    explanation: 'An export makes a value available to another module. A named import selects that export explicitly, keeping file-level implementation details separate.',
    context: 'Multi-file Node.js ESM example: split the code at the file comments into math.ts and main.ts in a fresh folder. Add package.json containing {"type":"module"}. Run npx tsc math.ts main.ts --strict --target ES2022 --module NodeNext --moduleResolution NodeNext --types node --skipLibCheck --noEmitOnError --outDir out, then node out/main.js. Use the existing project compiler; no new dependencies are needed.',
    code: `// File: math.ts
export function add(left: number, right: number): number {
  return left + right;
}

// File: main.ts
import { add } from './math.js';

console.log(add(2, 3));`,
    output: '5',
    pitfall: 'Do not paste both file sections into one file. For Node.js ESM, use the emitted .js extension in relative imports rather than an extensionless path.',
    details: 'NodeNext resolves ./math.js to math.ts during checking and preserves the .js specifier in output. The package.json selects ESM for both the source interpretation and emitted JavaScript execution.',
    source: 'https://www.typescriptlang.org/docs/handbook/modules/theory.html#module-resolution',
  },
  {
    id: 'typescript-type-only-imports',
    topic: 'Modules',
    title: 'Separate type imports from runtime imports',
    explanation: 'import type marks a dependency needed only by the checker. Import runtime functions normally; their implementation must still be loaded when the program executes.',
    context: 'Multi-file Node.js ESM example: create model.ts and main.ts from the file comments, plus package.json containing {"type":"module"}. Run npx tsc model.ts main.ts --strict --target ES2022 --module NodeNext --moduleResolution NodeNext --verbatimModuleSyntax --types node --skipLibCheck --noEmitOnError --outDir out, then node out/main.js. Use a separate folder from the other module example.',
    code: `// File: model.ts
export interface User {
  name: string;
}

export function describe(user: User): string {
  return 'User: ' + user.name;
}

// File: main.ts
import type { User } from './model.js';
import { describe } from './model.js';

const user: User = { name: 'Ada' };
console.log(describe(user));`,
    output: 'User: Ada',
    pitfall: 'A type-only import cannot be used as a runtime value. An interface also cannot be used with instanceof because it has no runtime constructor.',
    details: 'With verbatimModuleSyntax, imports marked type are erased and ordinary value imports are retained. The emitted main.js loads describe but contains neither the User import nor its annotation.',
    source: 'https://www.typescriptlang.org/docs/handbook/modules/reference.html#type-only-imports-and-exports',
  },
]
