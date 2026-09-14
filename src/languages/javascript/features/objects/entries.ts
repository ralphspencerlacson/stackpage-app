import { defineEntries } from '../../content'

export const entries = defineEntries('Objects', [
  {
    id: 'javascript-objects-properties',
    title: 'Create and update named properties',
    explanation: 'Object literals group named values. Dot access uses a fixed name; brackets can use a computed key.',
    syntax: `const object = { key: value, shorthand, [computedKey]: value };
object[key];`,
    code: `const name = 'Ada';
const field = 'favorite drink';
const person = { name, age: 30, [field]: 'tea' };
person.age += 1;
person.city = 'Paris';
console.log(person.name, person.age);
console.log(person[field]);
delete person.city;
console.log(person.city);`,
    output: 'Ada 31\ntea\nundefined',
    pitfall: 'person.field reads the literal property "field", not the value held in field. A missing property usually reads as undefined.',
    details: 'The shorthand name is equivalent to name: name. The computed property creates a key containing a space, which requires bracket access. Assignment can update an existing property or add a new one; delete removes an own configurable property. const prevents replacing person, not these property edits.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer',
    keywords: ['object literal', 'property', 'computed key', 'shorthand', 'delete'],
    exercise: 'Add a computed "postal code" property and print it with brackets.',
    compatibility: 'Property shorthand and computed property names require ES2015; supported by ES2022.',
  },
  {
    id: 'javascript-objects-enumeration',
    title: 'List own keys, values, and entries',
    explanation: 'Object.keys, Object.values, and Object.entries expose own enumerable string-keyed properties as arrays.',
    syntax: `Object.keys(object);
Object.values(object);
Object.entries(object);`,
    code: `const stock = { apples: 3, pears: 2 };
console.log(Object.keys(stock).join(', '));
console.log(Object.values(stock).join(', '));
for (const [fruit, count] of Object.entries(stock)) {
  console.log(fruit + ': ' + count);
}
const prices = Object.fromEntries([['tea', 3], ['rice', 5]]);
console.log(prices.rice);`,
    output: 'apples, pears\n3, 2\napples: 3\npears: 2\n5',
    pitfall: 'These enumeration methods exclude inherited, non-enumerable, and symbol-keyed properties. Integer-index keys are ordered numerically before other string keys.',
    details: 'keys gives property names, values gives their values, and entries pairs the two for destructuring in a loop. The ordinary non-index string keys here follow creation order. fromEntries performs the reverse construction from key/value pairs; later duplicate keys replace earlier values.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries',
    keywords: ['Object.keys', 'Object.values', 'Object.entries', 'Object.fromEntries', 'enumeration'],
    exercise: 'Add oranges with stock 4 and predict all enumeration output changes.',
    compatibility: 'values/entries require ES2017; fromEntries requires ES2019. Supported by ES2022.',
  },
  {
    id: 'javascript-objects-destructuring',
    title: 'Extract, rename, and default properties',
    explanation: 'Object destructuring reads properties by name and can collect the remaining own enumerable properties with rest.',
    syntax: 'const { key: localName = fallback, ...rest } = object;',
    code: `const user = { name: 'Ada', role: undefined, city: 'Paris', nickname: null };
const { name: displayName, role = 'reader', nickname = 'Guest', ...location } = user;
console.log(displayName, role);
console.log(nickname);
console.log(JSON.stringify(location));
console.log(user.name);`,
    output: 'Ada reader\nnull\n{"city":"Paris"}\nAda',
    pitfall: 'The colon renames a binding; it is not a type annotation. Defaults replace undefined, not null. Destructuring null or undefined directly throws.',
    details: 'name is read into displayName, while the undefined role activates its default. nickname stays null. Rest creates a new object excluding the three extracted keys, leaving city. The source is not changed, and extracted primitive values are not live links to future property assignments.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring#object_destructuring',
    keywords: ['destructuring', 'rename', 'default', 'object rest'],
    exercise: 'Set role to "editor" and remove nickname, then predict which defaults apply.',
    compatibility: 'Object destructuring is ES2015; object rest requires ES2018. Supported by ES2022.',
  },
  {
    id: 'javascript-objects-optional-own',
    title: 'Read optional data and check ownership',
    explanation: 'Optional chaining safely traverses nullish values; Object.hasOwn checks whether a property exists directly on an object.',
    syntax: `object?.nested?.property ?? fallback;
Object.hasOwn(object, key);
key in object;`,
    code: `const profile = { name: 'Ada', address: null, nickname: undefined };
console.log(profile.address?.city ?? 'Unknown city');
console.log(profile.preferences?.theme ?? 'light');
console.log(Object.hasOwn(profile, 'nickname'));
console.log(Object.hasOwn(profile, 'theme'));
console.log('toString' in profile);
console.log(Object.hasOwn(profile, 'toString'));`,
    output: 'Unknown city\nlight\ntrue\nfalse\ntrue\nfalse',
    pitfall: 'A value of undefined does not mean the property is absent. in also checks the prototype chain; Object.hasOwn only checks the object itself.',
    details: 'The null address and missing preferences stop their optional chains and yield undefined, triggering the defaults. nickname exists even though its value is undefined. toString comes from Object.prototype, so in finds it but hasOwn does not. Put ?. at each potentially nullish step; it does not validate other value types.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn',
    keywords: ['optional chaining', 'Object.hasOwn', 'in', 'ownership', 'undefined'],
    exercise: 'Assign profile.toString = undefined and predict the final ownership check.',
    compatibility: 'Optional chaining and ?? require ES2020; Object.hasOwn requires ES2022 and may be absent in older engines.',
  },
  {
    id: 'javascript-objects-shallow-copy',
    title: 'Copy and merge without assuming a deep clone',
    explanation: 'Object spread copies own enumerable properties into a new object. Later properties override earlier ones, but nested references stay shared.',
    syntax: 'const copy = { ...original, key: replacement };',
    code: `const original = { name: 'Ada', settings: { theme: 'light' } };
const copy = { ...original, name: 'Ben' };
copy.settings.theme = 'dark';
console.log(original.name, copy.name);
console.log(original.settings.theme);
console.log(original === copy, original.settings === copy.settings);
const separate = { ...original, settings: { ...original.settings, theme: 'blue' } };
console.log(original.settings.theme, separate.settings.theme);`,
    output: 'Ada Ben\ndark\nfalse true\ndark blue',
    pitfall: 'Spread and Object.assign are shallow, not recursive clones. Spread also does not preserve an object\'s prototype or non-enumerable properties.',
    details: 'The new outer object gives copy an independent name property, but settings still points to the original nested object. Mutating that shared object changes what both references see. The separate construction copies settings too, allowing a different theme at that level. Deeper nested changes require copying every affected level.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax#copying_and_merging_objects',
    keywords: ['object spread', 'merge', 'shallow copy', 'reference', 'mutation'],
    exercise: 'Add a top-level city override to copy and verify that original has no own city property.',
    compatibility: 'Object spread requires ES2018; supported by ES2022. No deep-clone API is needed.',
  },
])
