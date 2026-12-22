/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'auth.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/auth/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"logout"]],
    types: placeholder as Registry['auth.access_tokens.destroy']['types'],
  },
  'account.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['account.profile.show']['types'],
  },
  'account.profile.update': {
    methods: ["PATCH"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['account.profile.update']['types'],
  },
  'account.profile.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['account.profile.destroy']['types'],
  },
  'account.library.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/books',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"books"]],
    types: placeholder as Registry['account.library.index']['types'],
  },
  'account.library.store': {
    methods: ["POST"],
    pattern: '/api/v1/account/books/:bookId',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"books"],[1,"bookId"]],
    types: placeholder as Registry['account.library.store']['types'],
  },
  'account.library.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/account/books/:bookId',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"books"],[1,"bookId"]],
    types: placeholder as Registry['account.library.destroy']['types'],
  },
  'authors.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"]],
    types: placeholder as Registry['authors.index']['types'],
  },
  'authors.store': {
    methods: ["POST"],
    pattern: '/api/v1/authors',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"]],
    types: placeholder as Registry['authors.store']['types'],
  },
  'authors.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.show']['types'],
  },
  'authors.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.update']['types'],
  },
  'authors.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/authors/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"authors"],[1,"id"]],
    types: placeholder as Registry['authors.destroy']['types'],
  },
  'categories.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/categories',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"]],
    types: placeholder as Registry['categories.index']['types'],
  },
  'categories.store': {
    methods: ["POST"],
    pattern: '/api/v1/categories',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"]],
    types: placeholder as Registry['categories.store']['types'],
  },
  'categories.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.show']['types'],
  },
  'categories.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.update']['types'],
  },
  'categories.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/categories/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"categories"],[1,"id"]],
    types: placeholder as Registry['categories.destroy']['types'],
  },
  'publishers.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/publishers',
    tokens: [[0,"api"],[0,"v1"],[0,"publishers"]],
    types: placeholder as Registry['publishers.index']['types'],
  },
  'publishers.store': {
    methods: ["POST"],
    pattern: '/api/v1/publishers',
    tokens: [[0,"api"],[0,"v1"],[0,"publishers"]],
    types: placeholder as Registry['publishers.store']['types'],
  },
  'publishers.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/publishers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"publishers"],[1,"id"]],
    types: placeholder as Registry['publishers.show']['types'],
  },
  'publishers.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/publishers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"publishers"],[1,"id"]],
    types: placeholder as Registry['publishers.update']['types'],
  },
  'publishers.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/publishers/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"publishers"],[1,"id"]],
    types: placeholder as Registry['publishers.destroy']['types'],
  },
  'books.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.index']['types'],
  },
  'books.store': {
    methods: ["POST"],
    pattern: '/api/v1/books',
    tokens: [[0,"api"],[0,"v1"],[0,"books"]],
    types: placeholder as Registry['books.store']['types'],
  },
  'books.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.show']['types'],
  },
  'books.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.update']['types'],
  },
  'books.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"id"]],
    types: placeholder as Registry['books.destroy']['types'],
  },
  'books.comments.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:bookId/comments',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"comments"]],
    types: placeholder as Registry['books.comments.index']['types'],
  },
  'books.comments.store': {
    methods: ["POST"],
    pattern: '/api/v1/books/:bookId/comments',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"comments"]],
    types: placeholder as Registry['books.comments.store']['types'],
  },
  'books.comments.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:bookId/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.show']['types'],
  },
  'books.comments.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:bookId/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.update']['types'],
  },
  'books.comments.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:bookId/comments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"comments"],[1,"id"]],
    types: placeholder as Registry['books.comments.destroy']['types'],
  },
  'books.ratings.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:bookId/ratings',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"ratings"]],
    types: placeholder as Registry['books.ratings.index']['types'],
  },
  'books.ratings.store': {
    methods: ["POST"],
    pattern: '/api/v1/books/:bookId/ratings',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"ratings"]],
    types: placeholder as Registry['books.ratings.store']['types'],
  },
  'books.ratings.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/books/:bookId/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['books.ratings.show']['types'],
  },
  'books.ratings.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/books/:bookId/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['books.ratings.update']['types'],
  },
  'books.ratings.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/books/:bookId/ratings/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"books"],[1,"bookId"],[0,"ratings"],[1,"id"]],
    types: placeholder as Registry['books.ratings.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
