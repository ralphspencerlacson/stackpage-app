import { entries as api_setup } from './features/api-setup/entries'
import { entries as routing } from './features/routing/entries'
import { entries as controllers } from './features/controllers/entries'
import { entries as requests } from './features/requests/entries'
import { entries as validation } from './features/validation/entries'
import { entries as api_resources } from './features/api-resources/entries'
import { entries as pagination } from './features/pagination/entries'
import { entries as authentication } from './features/authentication/entries'
import { entries as authorization } from './features/authorization/entries'
import { entries as middleware } from './features/middleware/entries'
import { entries as rate_limiting } from './features/rate-limiting/entries'
import { entries as migrations } from './features/migrations/entries'
import { entries as eloquent_models } from './features/eloquent-models/entries'
import { entries as relationships } from './features/relationships/entries'
import { entries as transactions } from './features/transactions/entries'
import { entries as file_uploads } from './features/file-uploads/entries'
import { entries as caching } from './features/caching/entries'
import { entries as queues } from './features/queues/entries'
import { entries as error_handling } from './features/error-handling/entries'
import { entries as testing } from './features/testing/entries'

export const entries = [
  ...api_setup,
  ...routing,
  ...controllers,
  ...requests,
  ...validation,
  ...api_resources,
  ...pagination,
  ...authentication,
  ...authorization,
  ...middleware,
  ...rate_limiting,
  ...migrations,
  ...eloquent_models,
  ...relationships,
  ...transactions,
  ...file_uploads,
  ...caching,
  ...queues,
  ...error_handling,
  ...testing,
]
