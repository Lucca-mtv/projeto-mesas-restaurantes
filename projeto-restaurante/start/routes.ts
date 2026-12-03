/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'
import { throttle } from '#start/limiter'

router.post('/login', [controllers.Auth, 'login']).use(throttle)
router.post('/cadastro', [controllers.Auth, 'store'])

router
  .group(() => {
    router.post('/logout', [controllers.Auth, 'logout'])
    router.get('/me', [controllers.Auth, 'me'])
    router.get('/mesas', [controllers.Mesas, 'index'])
  })
  .use(middleware.auth())
