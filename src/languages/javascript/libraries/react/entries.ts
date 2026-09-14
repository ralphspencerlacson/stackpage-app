import { entries as components } from './features/components/entries'
import { entries as jsx } from './features/jsx/entries'
import { entries as props } from './features/props/entries'
import { entries as events } from './features/events/entries'
import { entries as state } from './features/state/entries'
import { entries as conditionalRendering } from './features/conditional-rendering/entries'
import { entries as renderingLists } from './features/rendering-lists/entries'
import { entries as forms } from './features/forms/entries'
import { entries as effects } from './features/effects/entries'
import { entries as refs } from './features/refs/entries'
import { entries as sharingState } from './features/sharing-state/entries'
import { entries as customHooks } from './features/custom-hooks/entries'

export const entries = [
  ...components,
  ...jsx,
  ...props,
  ...events,
  ...state,
  ...conditionalRendering,
  ...renderingLists,
  ...forms,
  ...effects,
  ...refs,
  ...sharingState,
  ...customHooks,
]
