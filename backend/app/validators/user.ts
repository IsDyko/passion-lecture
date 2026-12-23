import vine from '@vinejs/vine'

/**
 * Shared rules for username, email and password.
 */
const username = () => vine.string().trim().minLength(3).maxLength(50)
const email = () => vine.string().trim().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(128)

/**
 * Validator to use when performing self-signup
 */
export const signupValidator = vine.create({
  username: username().unique({
    table: 'users',
    column: 'username',
  }),
  email: email().unique({
    table: 'users',
    column: 'email',
  }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})

export const updateProfileValidator = vine.withMetaData<{ userId: number }>().create({
  username: username()
    .unique({
      table: 'users',
      column: 'username',
      filter: (db, _value, field) => {
        db.whereNot('id', field.meta.userId)
      },
    })
    .optional(),

  email: email()
    .unique({
      table: 'users',
      column: 'email',
      filter: (db, _value, field) => {
        db.whereNot('id', field.meta.userId)
      },
    })
    .optional(),
})
