import { HttpContext } from '@adonisjs/core/http'
import Mesas from '../../database/data/mesas.json' with { type: 'json' }

export default class MesasController {
  async index({ response }: HttpContext) {
    return response.json(Mesas)
  }
}
