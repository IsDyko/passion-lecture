import vine from '@vinejs/vine'

export const authorValidator = vine.create({
  firstName: vine.string().minLength(1).maxLength(100).trim(),
  lastName: vine.string().minLength(1).maxLength(100).trim(),
})

export const updateAuthorValidator = vine.create({
  firstName: vine.string().minLength(1).maxLength(100).trim().optional(),
  lastName: vine.string().minLength(1).maxLength(100).trim().optional(),
})
