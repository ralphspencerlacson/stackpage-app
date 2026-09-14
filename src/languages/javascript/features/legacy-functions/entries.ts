import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-function-defaults',
    topic: 'Functions',
    title: 'Return a value with a default parameter',
    explanation: 'A function is a reusable set of instructions. This function accepts a name, uses friend if no name is given, and returns a greeting.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `function greet(name = 'friend') { // name is an input; = sets its default.
  return 'Hello, ' + name + '!'; // return sends the greeting back to the caller.
}
console.log(greet());
console.log(greet('Ada'));`,
    output: 'Hello, friend!\nHello, Ada!',
    pitfall: 'return does not print anything; console.log prints the returned value. The default is used for an omitted input or undefined, but not for null or an empty string.',
    details: '1. function defines greet; its instructions do not run yet. 2. greet() calls it without an input, so name is friend. 3. + joins the text pieces, return sends back Hello, friend!, and console.log prints it. 4. greet(\'Ada\') calls it again with Ada instead of the default, so the second line is Hello, Ada!.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters',
  },
  {
    id: 'javascript-arrows-and-rest',
    topic: 'Functions',
    title: 'Double a list of scores',
    explanation: 'A rest parameter (...) collects several inputs into one array. map uses a small arrow function to calculate a new value for each item in that array.',
    context: 'Run this whole example on its own in a plain modern browser console or Node.js; no setup is needed. Output shows only console.log lines, not console prompts or evaluation results.',
    code: `function doubleScores(...scores) { // ... collects the inputs into an array.
  return scores.map(score => score * 2); // The arrow returns each score times 2.
}
const doubledScores = doubleScores(2, 5);
console.log(doubledScores.join(', ')); // join makes one text line for display.`,
    output: '4, 10',
    pitfall: 'The arrow returns score * 2 automatically because it has no braces. If you write score => { score * 2; }, it will not return the result; braces require an explicit return.',
    details: '1. doubleScores(2, 5) collects 2 and 5 into the scores array [2, 5]; a rest parameter must be last in the parameter list. 2. map calls score => score * 2 once for each score. This function is called a callback because map calls it for us. 3. It calculates 4 and then 10, producing a new array [4, 10]. 4. return sends that array back to doubledScores. 5. join(\', \') places a comma and space between the values, so console.log prints exactly 4, 10.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions',
  },
]
