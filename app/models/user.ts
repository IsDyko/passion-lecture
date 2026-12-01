import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { hasMany, manyToMany } from '@adonisjs/lucid/orm'
import Comment from './comment.ts'
import type { HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import Rating from './rating.ts'
import Book from './book.ts'

export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  static accessTokens = DbAccessTokensProvider.forModel(User)
  declare currentAccessToken?: AccessToken

  get initials() {
    return this.username?.slice(0, 2).toUpperCase()
  }

  @hasMany(() => Comment)
  declare comments: HasMany<typeof Comment>

  @hasMany(() => Rating)
  declare ratings: HasMany<typeof Rating>

  @manyToMany(() => Book, {
    pivotTable: 'book_users',
    pivotTimestamps: {
      createdAt: 'created_at',
      updatedAt: false,
    },
  })
  declare books: ManyToMany<typeof Book>
}
