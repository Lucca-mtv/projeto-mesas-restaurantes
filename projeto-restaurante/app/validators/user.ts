import vine from '@vinejs/vine'

// /**
//  * Shared rules for email and senha.
//  */
const email = () => vine.string().email().maxLength(254)
const senha = () => vine.string().minLength(8).maxLength(32)

// /**
//  * Validator to use when performing self-signup
//  */
export const signupValidator = vine.create({
  nome: vine.string().maxLength(100),
  email: email().unique({ table: 'users', column: 'email' }),
  senha: senha(),
  confirmacaoSenha: senha().sameAs('senha'),
})

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  email: email(),
  senha: vine.string(),
})
