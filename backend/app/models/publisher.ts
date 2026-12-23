import { PublisherSchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import Book from './book.ts'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class Publisher extends PublisherSchema {
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
