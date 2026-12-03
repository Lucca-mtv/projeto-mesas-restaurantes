import User from '#models/user'
import UserTransformer from '#transformers/user_transformer'
import { loginValidator, signupValidator } from '#validators/user'
import { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async store({ request, serialize, response }: HttpContext) {
    const novoUser = await request.validateUsing(signupValidator)
    const user = await User.create({
      nome: novoUser.nome,
      email: novoUser.email,
      senha: novoUser.senha,
    })

    return response.created(await serialize(UserTransformer.transform(user)))
  }

  async login({ request, response }: HttpContext) {
    const payload = await request.validateUsing(loginValidator) //validateUsing é um validador do Vine JS para validar algo
    const login = await User.verifyCredentials(payload.email, payload.senha) // verifyCredentials é um metodo do LUCID para validar informações do Banco de Dados
    const token = await User.accessTokens.create(login)

    return response.json(token)
  }

  async logout({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const token = user.currentAccessToken!
    const userAuth = await User.accessTokens.delete(user, token.identifier)

    return response.json({ userAuth, message: 'Logout realizado com sucesso!' })
  }

  async me({ auth, serialize }: HttpContext) {
    const user = auth.getUserOrFail()

    return serialize(UserTransformer.transform(user))
  }
}
