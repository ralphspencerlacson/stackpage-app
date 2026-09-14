// Equivalent topic names used by different language guides.
const featureGroups: Record<string, string[]> = {
  'Lists': ['Arrays'],
  'Variables and Data Types': ['Variables', 'Data Types'],
  'Control Flow': ['Conditionals', 'Loops'],
  'Arrays and Objects': ['Arrays', 'Objects'],
  'Arrays and Tuples': ['Arrays', 'Tuples'],
  'Objects and Interfaces': ['Objects', 'Interfaces'],
  'Strings and Numbers': ['Strings', 'Numbers'],
  'Classes and Objects': ['Classes', 'Objects'],
  'Structs and Enums': ['Structs', 'Enums'],
  'Traits and Generics': ['Traits', 'Generics'],
  'Modules and Crates': ['Modules', 'Crates'],
  'Exceptions': ['Error Handling'],
  'Exception Handling': ['Error Handling'],
  'Futures and Async': ['Async Programming'],
}

export function featuresMatch(topic: string, active: string | null) {
  if (!active) return false
  const activeConcepts = featureGroups[active] ?? [active]
  return (featureGroups[topic] ?? [topic]).some((concept) => activeConcepts.includes(concept))
}
