import vine from '@vinejs/vine'

export const bookValidator = vine.create({
  title: vine.string().minLength(1).maxLength(255).trim(),
  pagesCount: vine.number().min(1).withoutDecimals(),
  excerptUrl: vine.string().url().optional(),
  summary: vine.string().trim().minLength(1),
  publicationYear: vine.number().min(1).withoutDecimals(),
  coverUrl: vine.string().url().optional(),
  authorId: vine.number().min(1).withoutDecimals().exists({ table: 'authors', column: 'id' }),
  categoryId: vine.number().min(1).withoutDecimals().exists({ table: 'categories', column: 'id' }),
  publisherId: vine.number().min(1).withoutDecimals().exists({ table: 'publishers', column: 'id' }),
})

export const updateBookValidator = vine.create({
  title: vine.string().minLength(1).maxLength(255).trim().optional(),
  pagesCount: vine.number().min(1).withoutDecimals().optional(),
  excerptUrl: vine.string().url().optional(),
  summary: vine.string().trim().minLength(1).optional(),
  publicationYear: vine.number().min(1).withoutDecimals().optional(),
  coverUrl: vine.string().url().optional(),
  authorId: vine
    .number()
    .min(1)
    .withoutDecimals()
    .exists({ table: 'authors', column: 'id' })
    .optional(),
  categoryId: vine
    .number()
    .min(1)
    .withoutDecimals()
    .exists({ table: 'categories', column: 'id' })
    .optional(),
  publisherId: vine
    .number()
    .min(1)
    .withoutDecimals()
    .exists({ table: 'publishers', column: 'id' })
    .optional(),
})
