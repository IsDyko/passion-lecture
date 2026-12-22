import Book from '#models/book'
import { bookValidator, updateBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    return Book.query()
      .preload('author')
      .preload('category')
      .preload('publisher')
      .orderBy('title', 'asc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(bookValidator)
    const book = await Book.create(data)
    return response.created(book)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Book.query()
      .where('id', params.id)
      .preload('author')
      .preload('category')
      .preload('publisher')
      .preload('comments')
      .preload('ratings')
      .firstOrFail()
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    const data = await request.validateUsing(updateBookValidator)
    book.merge(data)
    await book.save()
    return response.ok(book)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const book = await Book.findOrFail(params.id)
    await book.delete()
    return response.noContent()
  }
}
