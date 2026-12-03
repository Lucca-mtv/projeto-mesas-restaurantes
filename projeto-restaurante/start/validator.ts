/*
|--------------------------------------------------------------------------
| Validator file
|--------------------------------------------------------------------------
|
| The validator file is used for configuring global transforms for VineJS.
| The transform below converts all VineJS date outputs from JavaScript
| Date objects to Luxon DateTime instances, so that validated dates are
| ready to use with Lucid models and other parts of the app that expect
| Luxon DateTime.
|
*/

import { DateTime } from 'luxon'
import vine, { VineDate, SimpleMessagesProvider } from '@vinejs/vine'

declare module '@vinejs/vine/types' {
  interface VineGlobalTransforms {
    date: DateTime
  }
}

VineDate.transform((value) => DateTime.fromJSDate(value))

vine.messagesProvider = new SimpleMessagesProvider(
  {
    'required': 'O campo {{ field }} é obrigatório',
    'string': 'O campo {{ field }} deve ser um texto',
    'email': 'Informe um e-mail válido',
    'minLength': 'O campo {{ field }} deve ter no mínimo {{ min }} caracteres',
    'maxLength': 'O campo {{ field }} deve ter no máximo {{ max }} caracteres',
    'email.database.unique': 'Este e-mail já está cadastrado',
    'confirmacaoSenha.sameAs': 'As senhas não são iguais',
  },
  { email: 'e-mail', confirmacaoSenha: 'confirmação de senha' }
)
