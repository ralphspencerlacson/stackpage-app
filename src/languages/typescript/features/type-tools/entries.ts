import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-pick-and-partial',
    topic: 'Type Tools',
    title: 'Derive a limited update shape',
    explanation: 'Pick selects a subset of properties, and Partial makes those selected properties optional. Combining them describes updates without repeating every property type.',
    context: 'Standalone main.ts with --strict --exactOptionalPropertyTypes --target ES2022, compiled to CommonJS for Node.js. The extra optional-property flag prevents explicit undefined values in patches.',
    code: `interface Account {
  id: number;
  name: string;
  active: boolean;
}

type AccountPatch = Partial<Pick<Account, 'name' | 'active'>>;

function update(account: Account, patch: AccountPatch): Account {
  return { ...account, ...patch };
}

const original: Account = { id: 1, name: 'Ada', active: true };
const changed = update(original, { name: 'Lin' });
console.log(JSON.stringify(changed));
console.log(original.name);`,
    output: '{"id":1,"name":"Lin","active":true}\nAda',
    pitfall: 'Utility types do not remove properties or validate patches at runtime. Validate external patches and explicitly select allowed fields before merging them.',
    details: 'The spread creates a new object, leaving original unchanged. Pick excludes id from the declared update shape; this is not a security boundary because structural typing can allow extra fields on existing variables.',
    source: 'https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype',
  },
  {
    id: 'typescript-satisfies-and-keyof',
    topic: 'Type Tools',
    title: 'Check a lookup table without widening its values',
    explanation: 'satisfies checks that a value matches a target shape while preserving useful inferred information. Combine it with as const for literal values, then derive keys and values from the actual object type.',
    context: 'Standalone main.ts using TypeScript 4.9 or newer with --strict --target ES2022; compile/run with Node.js.',
    code: `const statusCodes = {
  ok: 200,
  missing: 404,
} as const satisfies Record<string, number>;

type StatusName = keyof typeof statusCodes;
type StatusCode = (typeof statusCodes)[StatusName];

function codeFor(name: StatusName): StatusCode {
  return statusCodes[name];
}

console.log(codeFor('ok'));
console.log(codeFor('missing'));
// codeFor('broken'); // TS2345: broken is not a StatusName.`,
    output: '200\n404',
    pitfall: 'as const is not runtime validation or Object.freeze. It is appropriate for this locally written literal, not for claiming that external data is trustworthy.',
    details: 'StatusName is "ok" | "missing", and indexed access derives StatusCode as 200 | 404. typeof in a type position queries a static type; it is different from the runtime typeof operator.',
    source: 'https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html#the-satisfies-operator',
  },
]
