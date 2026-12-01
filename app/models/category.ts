import { CategorySchema } from '#database/schema'
import { hasMany } from '@adonisjs/lucid/orm'
import Book from './book.ts'
import type { HasMany } from '@adonisjs/lucid/types/relations'

export default class Category extends CategorySchema {
  @hasMany(() => Book)
  declare books: HasMany<typeof Book>
}
