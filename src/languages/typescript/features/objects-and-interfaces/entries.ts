import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-interface-properties',
    topic: 'Objects and Interfaces',
    title: 'Describe required, optional, and readonly properties',
    explanation: 'An interface names an object shape. Required properties must exist, optional properties may be absent, and readonly properties cannot be reassigned through that interface.',
    context: 'Standalone main.ts with --strict --target ES2022 and Node.js; also valid with --exactOptionalPropertyTypes.',
    code: `interface Profile {
  readonly id: number;
  name: string;
  nickname?: string;
}

function label(profile: Profile): string {
  return profile.nickname ?? profile.name;
}

const profile: Profile = { id: 1, name: 'Ada' };
console.log(label(profile));
profile.nickname = 'A';
console.log(label(profile));
// profile.id = 2; // TS2540: id is read-only.`,
    output: 'Ada\nA',
    pitfall: 'An optional property must still be handled as potentially undefined when read. readonly does not freeze the object at runtime.',
    details: 'The nickname fallback is null-safe. With exactOptionalPropertyTypes enabled, nickname?: string permits omission but not assigning undefined unless undefined is explicitly part of the property type.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#property-modifiers',
  },
  {
    id: 'typescript-interface-extension',
    topic: 'Objects and Interfaces',
    title: 'Extend shapes and use structural typing',
    explanation: 'An interface can extend another interface to reuse its fields. Compatibility is structural: an object can be passed when it has the required members, without declaring that it implements the interface.',
    context: 'Standalone main.ts under --strict --target ES2022; compile/run with Node.js using Getting Started.',
    code: `interface Named {
  name: string;
}

interface Member extends Named {
  points: number;
}

function greet(person: Named): string {
  return 'Hello, ' + person.name;
}

const member: Member = { name: 'Lin', points: 12 };
console.log(greet(member));
console.log(member.points);`,
    output: 'Hello, Lin\n12',
    pitfall: 'Fresh object literals get excess-property checks. Passing { name: "Lin", points: 12 } directly to greet is rejected even though the existing member variable is accepted.',
    details: 'greet only promises to use the Named portion of its argument. Interfaces are compile-time descriptions, not constructors or runtime checks for external objects.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types',
  },
]
