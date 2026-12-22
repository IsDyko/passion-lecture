import vine from '@vinejs/vine'

export const publisherValidator = vine.create({
  name: vine
    .string()
    .minLength(1)
    .maxLength(150)
    .trim()
    .unique({ table: 'publishers', column: 'name' }),
})

export const updatePublisherValidator = vine.create({
  name: vine
    .string()
    .minLength(1)
    .maxLength(150)
    .trim()
    .unique({
      table: 'publishers',
      column: 'name',
      filter: (db, _value, field) => {
        db.whereNot('id', field.meta.publisherId) // Comme faire Select * from publishers where name= ... AND id != 1
      },
    })
    .optional(),
})
