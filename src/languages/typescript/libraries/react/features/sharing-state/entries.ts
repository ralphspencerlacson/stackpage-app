import { defineEntries } from '../../content'

export const entries = defineEntries('Sharing State', [
  {
    id: 'typescript-react-sharing-state-lift',
    title: 'Lift a shared value to the common parent',
    explanation: 'When siblings must stay in sync, move their state to the closest common parent. Each child receives the same value and a callback that asks the parent to update it.',
    code: `import { useState } from 'react';

type NameFieldProps = { id: string; label: string; value: string; onChange: (value: string) => void };

function NameField({ id, label, value, onChange }: NameFieldProps) {
  return <p><label htmlFor={id}>{label}</label>
    <input id={id} value={value} onChange={event => onChange(event.currentTarget.value)} />
  </p>;
}

export default function App() {
  const [name, setName] = useState('Ada');
  return <main>
    <NameField id="badge" label="Badge name" value={name} onChange={setName} />
    <NameField id="ticket" label="Ticket name" value={name} onChange={setName} />
  </main>;
}`,
    output: 'Initial UI: Badge name and Ticket name inputs both contain Ada. Edit either input to Lin and both immediately display Lin.',
    details: 'App is the single source of truth. NameField has no copied local state, so there is nothing to synchronize. Different ids preserve unique label associations even though both controls share the same value.',
    pitfall: 'Initializing child state from a value prop creates a separate snapshot that does not follow later prop updates. Keep controlled children driven directly by the parent.',
    source: 'https://react.dev/learn/sharing-state-between-components',
    syntax: '<Field value={value} onChange={setValue} />',
    keywords: ['lifting state', 'single source of truth', 'controlled component', 'siblings'],
    exercise: 'Render a greeting in App that updates when either field changes.',
  },
  {
    id: 'typescript-react-sharing-state-context',
    title: 'Read nullable typed context through a guarded hook',
    explanation: 'Context delivers a value to descendants without passing it through every intermediate component. A nullable default and a guarded custom hook make a missing provider an explicit error.',
    code: `import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Theme = 'light' | 'dark';
type ThemeValue = { theme: Theme; toggle: () => void };
const ThemeContext = createContext<ThemeValue | null>(null);

function useTheme(): ThemeValue {
  const value = useContext(ThemeContext);
  if (value === null) throw new Error('useTheme requires ThemeProvider');
  return value;
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  function toggle() {
    setTheme(current => current === 'light' ? 'dark' : 'light');
  }
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}

function ThemePanel() {
  const { theme, toggle } = useTheme();
  return <section style={{ background: theme === 'light' ? '#fff' : '#222', color: theme === 'light' ? '#222' : '#fff' }}>
    <p>Theme: {theme}</p><button onClick={toggle}>Toggle theme</button>
  </section>;
}

export default function App() {
  return <ThemeProvider><ThemePanel /></ThemeProvider>;
}`,
    output: 'Initial UI: "Theme: light" on a white panel and Toggle theme. Click to show "Theme: dark" on a dark panel; click again to restore light.',
    details: 'React 19 lets the context object itself act as the provider. useTheme checks null and returns ThemeValue without a cast or assertion. The closest provider above a consumer supplies its value; removing ThemeProvider deliberately produces the helpful missing-provider error.',
    pitfall: 'A fabricated default object can hide a missing provider. Context shares the supplied value, but state still lives in ThemeProvider; context is not a separate global store.',
    source: 'https://react.dev/learn/typescript#typing-usecontext',
    syntax: `const Context = createContext<Value | null>(null);
<Context value={value}>
  {children}
</Context>`,
    keywords: ['context', 'nullable context', 'provider', 'guarded hook', 'ReactNode'],
    exercise: 'Add a second ThemePanel under the same provider and confirm either toggle updates both.',
  },
])
