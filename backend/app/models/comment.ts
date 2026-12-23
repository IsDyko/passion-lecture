import { CommentSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import Book from './book.ts'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from './user.ts'

export default class Comment extends CommentSchema {
  @belongsTo(() => Book)
  declare author: BelongsTo<typeof Book>

  @belongsTo(() => User)
  declare users: BelongsTo<typeof User>
}
