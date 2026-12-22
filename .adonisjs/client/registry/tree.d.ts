/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
      destroy: typeof routes['auth.access_tokens.destroy']
    }
  }
  account: {
    profile: {
      show: typeof routes['account.profile.show']
      update: typeof routes['account.profile.update']
      destroy: typeof routes['account.profile.destroy']
    }
    library: {
      index: typeof routes['account.library.index']
      store: typeof routes['account.library.store']
      destroy: typeof routes['account.library.destroy']
    }
  }
  authors: {
    index: typeof routes['authors.index']
    store: typeof routes['authors.store']
    show: typeof routes['authors.show']
    update: typeof routes['authors.update']
    destroy: typeof routes['authors.destroy']
  }
  categories: {
    index: typeof routes['categories.index']
    store: typeof routes['categories.store']
    show: typeof routes['categories.show']
    update: typeof routes['categories.update']
    destroy: typeof routes['categories.destroy']
  }
  publishers: {
    index: typeof routes['publishers.index']
    store: typeof routes['publishers.store']
    show: typeof routes['publishers.show']
    update: typeof routes['publishers.update']
    destroy: typeof routes['publishers.destroy']
  }
  books: {
    index: typeof routes['books.index']
    store: typeof routes['books.store']
    show: typeof routes['books.show']
    update: typeof routes['books.update']
    destroy: typeof routes['books.destroy']
    comments: {
      index: typeof routes['books.comments.index']
      store: typeof routes['books.comments.store']
      show: typeof routes['books.comments.show']
      update: typeof routes['books.comments.update']
      destroy: typeof routes['books.comments.destroy']
    }
    ratings: {
      index: typeof routes['books.ratings.index']
      store: typeof routes['books.ratings.store']
      show: typeof routes['books.ratings.show']
      update: typeof routes['books.ratings.update']
      destroy: typeof routes['books.ratings.destroy']
    }
  }
}
