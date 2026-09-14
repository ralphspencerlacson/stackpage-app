import type { CheatsheetEntry } from '../../../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    id: 'javascript-dom-click-event',
    topic: 'Browser Basics',
    title: 'Handle a click and update text safely',
    explanation: 'Select existing elements, subscribe to an event, and change textContent to display plain text. Keep the state in JavaScript and render the new count after each click.',
    context: 'Browser only. Create index.html containing <button id="increment" type="button">Add one</button><p id="count" aria-live="polite">Count: 0</p><script src="main.js" defer></script>. Put the code in main.js beside it, open index.html, and click Add one twice.',
    code: `const button = document.querySelector('#increment');
const display = document.querySelector('#count');
if (!button || !display) {
  throw new Error('Required page elements are missing');
}
let count = 0;
button.addEventListener('click', () => {
  count += 1;
  display.textContent = 'Count: ' + count;
  console.log(display.textContent);
});`,
    output: 'After two clicks, console output is:\nCount: 1\nCount: 2\nThe paragraph displays Count: 2. Nothing is logged before the first click.',
    pitfall: 'querySelector can return null if the selector is wrong or the script runs before the HTML exists. Do not use innerHTML to display untrusted text.',
    details: 'defer runs this external classic script after HTML parsing. A native button supplies keyboard activation without custom key handlers. textContent treats markup characters as text, and aria-live announces the updated count to assistive technology.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener',
  },
  {
    id: 'javascript-fetch-json-safely',
    topic: 'Browser Basics',
    title: 'Fetch JSON and handle HTTP failure',
    explanation: 'fetch resolves to a Response even for HTTP errors such as 404. Check response.ok, parse the body asynchronously, and validate the data before displaying it.',
    context: 'Browser with an HTTP static server, not a file:// page. Serve three files from one directory: index.html containing <p id="status" role="status">Loading...</p><script type="module" src="main.js"></script>; profile.json containing {"name":"Ada"}; and main.js containing the code. Open index.html through the server URL.',
    code: `const status = document.querySelector('#status');
if (!status) throw new Error('Missing status element');

async function loadProfile() {
  try {
    const response = await fetch('./profile.json');
    if (!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    const profile = await response.json();
    if (typeof profile?.name !== 'string') {
      throw new Error('Expected a name string');
    }
    status.textContent = 'Hello, ' + profile.name;
    console.log(status.textContent);
  } catch (error) {
    status.textContent = 'Unable to load profile';
    console.log(status.textContent);
    console.error(error instanceof Error ? error.message : String(error));
  }
}
void loadProfile();`,
    output: 'With the supplied profile.json and an HTTP 200 response, the console logs Hello, Ada and the paragraph displays Hello, Ada. On failure, both show Unable to load profile and console.error reports the cause, which depends on the failure.',
    pitfall: 'A fulfilled fetch promise does not mean the HTTP request succeeded. Cross-origin requests also require server CORS permission; no-cors does not give readable JSON.',
    details: 'response.ok covers status codes 200 through 299. Network failures, malformed JSON, and invalid data reach the same catch handler here. A response body is normally consumed once; use AbortController when a request needs cancellation.',
    source: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
  },
]
