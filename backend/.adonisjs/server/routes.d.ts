import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'account.profile.show': { paramsTuple?: []; params?: {} }
    'account.profile.update': { paramsTuple?: []; params?: {} }
    'account.profile.destroy': { paramsTuple?: []; params?: {} }
    'account.library.index': { paramsTuple?: []; params?: {} }
    'account.library.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'account.library.destroy': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.store': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'authors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.store': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.index': { paramsTuple?: []; params?: {} }
    'publishers.store': { paramsTuple?: []; params?: {} }
    'publishers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.comments.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.comments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.ratings.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.ratings.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
  GET: {
    'account.profile.show': { paramsTuple?: []; params?: {} }
    'account.library.index': { paramsTuple?: []; params?: {} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.index': { paramsTuple?: []; params?: {} }
    'publishers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.ratings.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
  HEAD: {
    'account.profile.show': { paramsTuple?: []; params?: {} }
    'account.library.index': { paramsTuple?: []; params?: {} }
    'authors.index': { paramsTuple?: []; params?: {} }
    'authors.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.index': { paramsTuple?: []; params?: {} }
    'categories.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.index': { paramsTuple?: []; params?: {} }
    'publishers.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.index': { paramsTuple?: []; params?: {} }
    'books.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.comments.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.index': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.ratings.show': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'account.library.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'authors.store': { paramsTuple?: []; params?: {} }
    'categories.store': { paramsTuple?: []; params?: {} }
    'publishers.store': { paramsTuple?: []; params?: {} }
    'books.store': { paramsTuple?: []; params?: {} }
    'books.comments.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'books.ratings.store': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
  }
  PATCH: {
    'account.profile.update': { paramsTuple?: []; params?: {} }
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
  DELETE: {
    'account.profile.destroy': { paramsTuple?: []; params?: {} }
    'account.library.destroy': { paramsTuple: [ParamValue]; params: {'bookId': ParamValue} }
    'authors.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.destroy': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
  PUT: {
    'authors.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'categories.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publishers.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'books.comments.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
    'books.ratings.update': { paramsTuple: [ParamValue,ParamValue]; params: {'bookId': ParamValue,'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}