import { defineEntries } from '../../content'

export const entries = defineEntries('Objects', [
  {
    id: 'typescript-objects-type-alias',
    title: 'Describe an object shape with a type alias',
    explanation: 'Object literals group related properties. A type alias gives their expected shape a reusable name, while dot access, destructuring, and spread remain ordinary JavaScript operations.',
    syntax: `type Item = {
  name: string;
  price: number
};
const item: Item = { ... };`,
    code: `type Item = { name: string; price: number };
const item: Item = { name: 'book', price: 10 };
const { name: itemName, price } = item;
const discounted: Item = { ...item, price: price - 2 };
console.log(itemName + ': ' + price);
console.log(discounted.name + ': ' + discounted.price);
console.log(item.price);`,
    output: 'book: 10\nbook: 8\n10',
    pitfall: 'Object spread is shallow: nested objects remain shared references. A type alias is erased and cannot be used as a runtime constructor or validator.',
    details: 'Item requires both name and price with their respective types. Destructuring renames the name property to a local itemName binding, avoiding the browser global name. Spread copies the top-level properties into a new object, and the later price property replaces the copied price. The original item is not mutated.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-aliases',
    keywords: ['object literal', 'type alias', 'destructuring', 'spread'],
    exercise: 'Add a category string to Item and supply it in the original object; observe that spread carries it into the copy.',
  },
  {
    id: 'typescript-objects-interfaces',
    title: 'Name and extend an object contract with an interface',
    explanation: 'An interface describes an object shape and can extend another interface. Like an object type alias, it checks compatibility by members rather than creating an object at runtime.',
    syntax: `interface Named {
  name: string
}
interface User extends Named {
  active: boolean
}`,
    code: `interface Named {
  name: string;
}
interface User extends Named {
  active: boolean;
}
function describe(user: User): string {
  return user.name + ': ' + (user.active ? 'active' : 'inactive');
}
const user: User = { name: 'Ada', active: true };
console.log(describe(user));`,
    output: 'Ada: active',
    pitfall: 'An interface is not a class: new User() and instanceof User are not available. Interfaces do not insert runtime checks for supplied properties.',
    details: 'User inherits the name requirement from Named and adds active. The object literal supplies both, and describe uses them with their declared types. Interfaces support extension and declaration merging; type aliases can also name unions and primitives. Neither notation changes the object emitted to JavaScript.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#extending-types',
    keywords: ['interface', 'extends', 'object contract', 'type erasure'],
    exercise: 'Extend User with an Admin interface that requires a permissions string array and create one valid object.',
  },
  {
    id: 'typescript-objects-optional-readonly',
    title: 'Model optional properties and readonly access',
    explanation: 'A question mark allows a property to be absent. readonly prohibits assignment through that typed reference. With exactOptionalPropertyTypes, omission differs from explicitly storing undefined unless undefined is included in the property type.',
    syntax: `type User = {
  readonly id: number;
  nickname?: string
};`,
    code: `type User = { readonly id: number; nickname?: string };
const user: User = { id: 1 };
console.log(user.nickname ?? 'Guest');
user.nickname = 'Ada';
console.log(user.id + ': ' + user.nickname);
delete user.nickname;
console.log(Object.hasOwn(user, 'nickname'));`,
    output: 'Guest\n1: Ada\nfalse',
    pitfall: 'user.nickname = undefined is rejected with exactOptionalPropertyTypes here; delete models removal. readonly id is a compile-time restriction, not a runtime freeze.',
    details: 'The first read is string | undefined because nickname may not exist. After assigning Ada, the property is present. delete removes this optional property, and Object.hasOwn confirms its absence. The id stays readable but assigning a new id through user would be rejected by the checker.',
    source: 'https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html',
    keywords: ['optional property', 'readonly', 'exactOptionalPropertyTypes', 'delete'],
    exercise: 'Allow explicit undefined by changing nickname to nickname?: string | undefined, then compare assignment with delete using Object.hasOwn.',
  },
  {
    id: 'typescript-objects-structural-typing',
    title: 'Understand structural compatibility and excess properties',
    explanation: 'TypeScript usually compares object types by their required members, not by declared names. A value with extra members can fit a smaller shape, but fresh object literals receive additional excess-property checks.',
    syntax: `type Named = { name: string };
const view: Named = richerObject;`,
    code: `type Named = { name: string };
function greet(person: Named): string {
  return 'Hello, ' + person.name;
}
const full = { name: 'Ada', points: 10 };
const view: Named = full;
console.log(greet(full));
console.log(Object.hasOwn(view, 'points'));
console.log(view === full);`,
    output: 'Hello, Ada\ntrue\ntrue',
    pitfall: 'Assigning a smaller type does not strip extra runtime properties or sanitize data. Passing a fresh literal with points directly to greet would trigger an excess-property check.',
    details: 'full meets the name requirement, so it can be passed to greet and assigned to view. The narrower view does not expose points as a declared member, but Object.hasOwn shows the property still exists. Both bindings reference the same object. Excess-property checks catch likely mistakes in fresh literals rather than imposing exact runtime shapes.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/objects.html#excess-property-checks',
    keywords: ['structural typing', 'excess property', 'alias', 'runtime erasure'],
    exercise: 'Try greet({ name: "Ada", points: 10 }) in the Playground and compare its diagnostic with the variable-based call.',
  },
  {
    id: 'typescript-objects-own-properties',
    title: 'Check own properties and guard dictionary lookups',
    explanation: 'The in operator checks an object and its prototype chain. Object.hasOwn checks only directly owned properties. Dynamic dictionary reads still need missing-value handling under noUncheckedIndexedAccess.',
    syntax: `Object.hasOwn(object, key);
key in object;
const value = dictionary[key];`,
    code: `const counts: Record<string, number> = { apples: 2, pears: 0 };
console.log('toString' in counts);
console.log(Object.hasOwn(counts, 'toString'));
for (const key of Object.keys(counts)) {
  const count = counts[key];
  if (count !== undefined) {
    console.log(key + ': ' + count);
  }
}
const missing = Object.hasOwn(counts, 'plums') ? counts['plums'] : undefined;
console.log(missing ?? 'missing');`,
    output: 'true\nfalse\napples: 2\npears: 0\nmissing',
    pitfall: 'Object.hasOwn does not generally narrow an indexed value in TypeScript, and property presence alone does not validate its value type. in includes inherited properties.',
    details: 'Record<string, number> documents dictionary entries, but does not guarantee every possible key exists. toString is inherited from Object.prototype rather than owned by counts. Object.keys lists own enumerable string keys; these non-integer keys appear in insertion order. Capturing and checking each lookup makes the numeric read safe without !. The absent plums key gets a fallback.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn#description',
    keywords: ['Object.hasOwn', 'in', 'Object.keys', 'Record', 'prototype', 'indexed access'],
    exercise: 'Add plums: 4 and predict the new iteration line and final result. Keep the lookup guard even after an own-property check.',
  },
])
