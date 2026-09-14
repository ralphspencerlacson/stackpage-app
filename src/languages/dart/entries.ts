import { entries as variables } from './features/variables/entries'
import { entries as dataTypes } from './features/data-types/entries'
import { entries as operators } from './features/operators/entries'
import { entries as conditionals } from './features/conditionals/entries'
import { entries as loops } from './features/loops/entries'
import { entries as functions } from './features/functions/entries'
import { entries as strings } from './features/strings/entries'
import { entries as lists } from './features/lists/entries'
import { entries as classesAndObjects } from './features/classes-and-objects/entries'

export const entries = [
  ...variables,
  ...dataTypes,
  ...operators,
  ...conditionals,
  ...loops,
  ...functions,
  ...strings,
  ...lists,
  ...classesAndObjects,
]
