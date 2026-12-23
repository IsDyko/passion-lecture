// import type { HttpContext } from '@adonisjs/core/http'

import Book from '#models/book'
import type { HttpContext } from '@adonisjs/http-server'

export default class LibraryController {
  async index({ auth }: HttpContext) {
    const user = auth.getUserOrFail()
    return await user
      .related('books')
      .query()
      .preload('author')
      .preload('category')
      .preload('publisher')
      .orderBy('title', 'asc')
  }

  async store({ auth, response, params }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.bookId)
    const isAdded = await user.related('books').query().where('books.id', book.id).first()
    if (isAdded) {
      return response.conflict({ message: 'Ce livre a déjà été ajouté' })
    }
    await user.related('books').attach([book.id])
    return response.created(book)
  }

  async destroy({ auth, response, params }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await user.related('books').query().where('books.id', params.bookId).firstOrFail()
    await user.related('books').detach([book.id])
    return response.noContent()
  }
}
