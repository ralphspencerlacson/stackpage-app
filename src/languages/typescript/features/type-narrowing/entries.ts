import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-validate-unknown-json',
    topic: 'Type Narrowing',
    title: 'Validate unknown external data',
    explanation: 'Treat parsed JSON as unknown until runtime checks establish its shape. Checking for null, object type, property presence, and property value types allows safe access without a type assertion.',
    context: 'Standalone main.ts with --strict --target ES2022 and Node.js. The fixed JSON is syntactically valid; malformed JSON would throw and should be caught at the input boundary.',
    code: `function readName(value: unknown): string {
  if (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string'
  ) {
    return value.name.trim();
  }
  return 'Invalid user';
}

const valid: unknown = JSON.parse('{"name":" Ada "}');
const invalid: unknown = JSON.parse('{"name":42}');
console.log(readName(valid));
console.log(readName(invalid));
console.log(readName(null));`,
    output: 'Ada\nInvalid user\nInvalid user',
    pitfall: 'JSON.parse returns any, and writing as User would not validate anything. Assign its result to unknown and check every field your code needs.',
    details: 'typeof null is "object", so the explicit null check is necessary. The in check establishes the property before typeof validates its value. This validates the needed name field, not a complete application user schema.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-in-operator-narrowing',
  },
  {
    id: 'typescript-exhaustive-discriminated-unions',
    topic: 'Type Narrowing',
    title: 'Handle every discriminated union member',
    explanation: 'A shared literal property identifies each union member. Switching on that property reveals the matching fields, while a never check catches newly added cases that are not handled.',
    context: 'Standalone main.ts under --strict --target ES2022, using the Getting Started compile/run setup.',
    code: `type LoadState =
  | { kind: 'loading' }
  | { kind: 'ready'; count: number }
  | { kind: 'failed'; message: string };

function describe(state: LoadState): string {
  switch (state.kind) {
    case 'loading': return 'Loading';
    case 'ready': return 'Loaded ' + state.count;
    case 'failed': return 'Error: ' + state.message;
    default: {
      const unreachable: never = state;
      throw new Error('Unexpected state: ' + String(unreachable));
    }
  }
}

console.log(describe({ kind: 'loading' }));
console.log(describe({ kind: 'ready', count: 3 }));
console.log(describe({ kind: 'failed', message: 'Offline' }));`,
    output: 'Loading\nLoaded 3\nError: Offline',
    pitfall: 'A broad kind: string does not form a useful discriminant. Use distinct literal types, and validate untrusted input before treating it as this union.',
    details: 'With all cases handled, state has type never in default. Adding a union member without a matching case makes the assignment to never fail with TS2322. The throw is a runtime fallback, not input validation.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking',
  },
]
