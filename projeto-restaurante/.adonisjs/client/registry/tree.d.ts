/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    login: typeof routes['auth.login']
    store: typeof routes['auth.store']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  mesas: {
    index: typeof routes['mesas.index']
  }
}
