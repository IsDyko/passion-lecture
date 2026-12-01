import { BookSchema } from '#database/schema'
import { belongsTo, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import Author from './author.ts'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import Category from './category.ts'
import Publisher from './publisher.ts'
import Comment from './comment.ts'
import Rating from './rating.ts'
import User from './user.ts'

export default class Book extends BookSchema {
  @belongsTo(() => Author)
  declare author: BelongsTo<typeof Author>

  @belongsTo(() => Category)
  declare category: BelongsTo<typeof Category>

  @belongsTo(() => Publisher)
  declare publisher: BelongsTo<typeof Publisher>

  @hasMany(() => Comment)
  declare comments: HasMany<typeof Comment>

  @hasMany(() => Rating)
  declare ratings: HasMany<typeof Rating>

  @manyToMany(() => User, {
    pivotTable: 'book_users',
    pivotTimestamps: {
      createdAt: 'created_at',
      updatedAt: false,
    },
  })
  declare users: ManyToMany<typeof User>
}
