import { entries as widgets } from './features/widgets/entries'
import { entries as layout } from './features/layout/entries'
import { entries as responsive_layout } from './features/responsive-layout/entries'
import { entries as theming } from './features/theming/entries'
import { entries as lists } from './features/lists/entries'
import { entries as forms } from './features/forms/entries'
import { entries as dialogs } from './features/dialogs/entries'
import { entries as animations } from './features/animations/entries'
import { entries as state } from './features/state/entries'
import { entries as shared_state } from './features/shared-state/entries'
import { entries as lifecycle } from './features/lifecycle/entries'
import { entries as navigation } from './features/navigation/entries'
import { entries as models } from './features/models/entries'
import { entries as http_requests } from './features/http-requests/entries'
import { entries as api_errors } from './features/api-errors/entries'
import { entries as authentication } from './features/authentication/entries'
import { entries as pagination } from './features/pagination/entries'
import { entries as async_data } from './features/async-data/entries'
import { entries as local_storage } from './features/local-storage/entries'
import { entries as testing } from './features/testing/entries'

export const entries = [
  ...widgets,
  ...layout,
  ...responsive_layout,
  ...theming,
  ...lists,
  ...forms,
  ...dialogs,
  ...animations,
  ...state,
  ...shared_state,
  ...lifecycle,
  ...navigation,
  ...models,
  ...http_requests,
  ...api_errors,
  ...authentication,
  ...pagination,
  ...async_data,
  ...local_storage,
  ...testing,
]
