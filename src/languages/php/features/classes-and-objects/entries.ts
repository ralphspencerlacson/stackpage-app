import { defineEntries } from '../../content'

export const entries = defineEntries('Classes and Objects', [
  {
    id: 'php-objects-properties',
    title: 'Create an instance with typed properties',
    explanation: 'A class declares object structure. Constructor property promotion declares and initializes properties from arguments.',
    syntax: `class Name {
    public function __construct(public string $name) {
    }
}`,
    code: `<?php
declare(strict_types=1);
class User {
    public function __construct(public string $name, public int $age = 0) {}
}
$user = new User('Ada', 30);
echo $user->name, "\\n";
echo $user->age, "\\n";`,
    output: 'Ada\n30',
    pitfall: 'Declare properties instead of creating undeclared dynamic properties, which are deprecated for ordinary classes in PHP 8.2. Reading an uninitialized typed property throws Error.',
    details: 'new creates an instance and invokes its constructor. The public promotion syntax both declares each property and assigns the corresponding argument. The arrow operator reads instance members. A nullable typed property still needs initialization; ?string alone does not supply a null default.',
    source: 'https://www.php.net/manual/en/language.oop5.properties.php',
    keywords: ['class', 'new', 'typed property', 'promotion', 'dynamic property'],
    exercise: 'Create a second User with only a name and print the default age of 0.',
  },
  {
    id: 'php-objects-methods',
    title: 'Protect state behind methods',
    explanation: 'Methods operate on an instance through $this; private properties restrict direct access to the declaring class.',
    syntax: `private int $value = 0;
public function method(): int {
    return $this->value;
}`,
    code: `<?php
declare(strict_types=1);
class Counter {
    private int $value = 0;
    public function increment(): void {
        $this->value++;
    }
    public function current(): int {
        return $this->value;
    }
}
$counter = new Counter();
$counter->increment();
$counter->increment();
echo $counter->current(), "\\n";`,
    output: '2',
    pitfall: 'Accessing $counter->value outside the class throws Error. $this exists in instance methods, not static methods.',
    details: 'The property starts at zero for each new Counter. Each method call updates that particular instance. The void return declaration communicates that increment provides no result value; current exposes an int without allowing callers to assign the private property directly.',
    source: 'https://www.php.net/manual/en/language.oop5.visibility.php',
    keywords: ['method', '$this', 'private', 'public', 'encapsulation', 'void'],
    exercise: 'Create a second counter and verify its initial value is still 0.',
  },
  {
    id: 'php-objects-identity',
    title: 'Understand shared object identity',
    explanation: 'Assigning an object to another variable copies its object identifier, so both variables access the same instance.',
    syntax: `$other = $object;
$other->property = value;`,
    code: `<?php
declare(strict_types=1);
class Box {
    public int $count = 1;
}
$first = new Box();
$second = $first;
$second->count = 5;
echo $first->count, "\\n";
echo ($first === $second ? 'true' : 'false'), "\\n";
$second = new Box();
echo $first->count, "\\n";
echo ($first === $second ? 'true' : 'false'), "\\n";`,
    output: '5\ntrue\n5\nfalse',
    pitfall: 'Shared object identity is not the same as an explicit =& variable alias. Reassigning second does not rebind first.',
    details: 'The first assignment shares access to one Box, making its property update visible through either variable. The later new expression creates a different Box only for second. Strict object equality tests instance identity; loose == compares same-class objects by their properties instead.',
    source: 'https://www.php.net/manual/en/language.oop5.references.php',
    keywords: ['object identity', 'assignment', 'reference', '===', 'instance'],
    exercise: 'Print second->count after reassignment and predict 1.',
  },
  {
    id: 'php-objects-clone',
    title: 'Clone an object without assuming a deep copy',
    explanation: 'clone creates a new outer object with a shallow copy of its properties; nested objects remain shared by default.',
    syntax: '$copy = clone $original;',
    code: `<?php
declare(strict_types=1);
class Address {
    public string $city = 'Paris';
}
class Person {
    public string $name = 'Ada';
    public function __construct(public Address $address) {}
}
$original = new Person(new Address());
$copy = clone $original;
$copy->name = 'Lin';
$copy->address->city = 'Rome';
echo $original->name, "\\n";
echo $original->address->city, "\\n";
echo ($original === $copy ? 'true' : 'false'), "\\n";`,
    output: 'Ada\nRome\nfalse',
    pitfall: 'clone does not recursively clone an object graph. Nested objects and explicitly referenced properties can still share state.',
    details: 'The copied scalar name can change independently, while both Person instances retain the same Address identifier. Updating that Address is therefore visible through original. A class can implement __clone() and explicitly clone selected nested objects when independent ownership is required.',
    source: 'https://www.php.net/manual/en/language.oop5.cloning.php',
    keywords: ['clone', 'shallow copy', '__clone', 'nested object', 'identity'],
    exercise: 'Clone copy->address before changing its city and verify original stays Paris.',
  },
  {
    id: 'php-objects-nullsafe',
    title: 'Read an optional object with the nullsafe operator',
    explanation: '?-> returns null and skips the rest of the access chain when the object on its left is null.',
    syntax: '$object?->property ?? $fallback;',
    code: `<?php
declare(strict_types=1);
class Profile {
    public function __construct(public string $name) {}
}
function findProfile(bool $found): ?Profile {
    return $found ? new Profile('Ada') : null;
}
echo findProfile(false)?->name ?? 'guest', "\\n";
echo findProfile(true)?->name ?? 'guest', "\\n";`,
    output: 'guest\nAda',
    pitfall: 'Nullsafe access only handles null, not every invalid receiver or undeclared property. It cannot be used as an assignment target.',
    details: 'The nullable return type permits either a Profile instance or null. The first lookup produces null, so name is not accessed and ?? supplies guest. The second lookup reads the initialized name. If another link in a longer chain can independently be null, use ?-> at that link as well.',
    source: 'https://www.php.net/manual/en/language.oop5.basic.php#language.oop5.basic.nullsafe',
    keywords: ['?->', 'nullsafe', 'nullable', '??', 'object access'],
    exercise: 'Change the fallback to anonymous and predict only the first line changes.',
  },
])
