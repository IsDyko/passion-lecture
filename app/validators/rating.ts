import vine from '@vinejs/vine'

export const ratingValidator = vine.create({
  value: vine.number().withoutDecimals().min(1).max(5),
})
