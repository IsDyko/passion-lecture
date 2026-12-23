import vine from '@vinejs/vine'

export const categoryValidator = vine.create({
  name: vine
    .string()
    .minLength(1)
    .maxLength(100)
    .trim()
    .unique({ table: 'categories', column: 'name' }),
})

export const updateCategoryValidator = vine.withMetaData<{ categoryId: number }>().create({
  name: vine
    .string()
    .minLength(1)
    .maxLength(100)
    .trim()
    .unique({
      table: 'categories',
      column: 'name',
      filter: (db, _value, field) => {
        db.whereNot('id', field.meta.categoryId) // Comme faire Select * from categories where name= ... AND id != 1
      },
    })
    .optional(),
})
