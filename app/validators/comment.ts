import vine from '@vinejs/vine'
export const commentsValidator = vine.create({
  content: vine.string().trim().minLength(1).maxLength(2000),
})
