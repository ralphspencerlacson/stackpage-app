import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'typescript-early-return-branches',
    topic: 'Control Flow',
    title: 'Use early returns for separate cases',
    explanation: 'An early return finishes the function for one case. Later statements only need to handle the values that remain, making both the logic and the inferred types simpler.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config, paste this example on its own, and click Run.',
    code: `function ageGroup(age: number | undefined): string {
  if (age === undefined) {
    return 'Age not given'; // Stop here if age is missing.
  }
  if (age < 18) {
    return 'Child';
  }
  return 'Adult';
}

console.log(ageGroup(undefined));
console.log(ageGroup(12));
console.log(ageGroup(18));`,
    output: 'Age not given\nChild\nAdult',
    pitfall: 'Do not use if (!age) to check only for a missing age: it also matches zero, which is a valid age.',
    details: '1. With undefined, the first return ends the function with Age not given. After that check, TypeScript knows age is a number. 2. With 12, the second return gives Child. 3. With 18, neither if condition is true, so the final return gives Adult. Each call follows just one return path.',
    source: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#control-flow-analysis',
  },
  {
    id: 'typescript-loop-break-continue',
    topic: 'Control Flow',
    title: 'Skip and stop while iterating values',
    explanation: 'A for...of loop visits array values. continue skips the rest of the current iteration, while break exits the loop entirely.',
    context: 'Open https://www.typescriptlang.org/play, enable strict in TS Config, paste this example on its own, and click Run.',
    code: `const names = ['Ada', '', 'Ben', 'Stop', 'Cara'];

for (const firstName of names) {
  if (firstName === '') {
    continue; // Skip an empty name.
  }
  if (firstName === 'Stop') {
    break; // Stop the whole loop.
  }
  console.log(firstName);
}`,
    output: 'Ada\nBen',
    pitfall: 'continue moves to the next value; break ends the loop. Use for...of for array values, not for...in, which visits property keys.',
    details: '1. The loop reads Ada and prints it. 2. The empty string triggers continue, so nothing is printed for it. 3. Ben is printed next. 4. This example uses Stop as a stop marker: break ends the loop before printing it. Cara is never reached.',
    source: 'https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#forof-statements',
  },
]
