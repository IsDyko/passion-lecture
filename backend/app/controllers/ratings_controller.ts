import Book from '#models/book'
import Rating from '#models/rating'
import { ratingValidator } from '#validators/rating'
import type { HttpContext } from '@adonisjs/core/http'

export default class RatingsController {
  /**
   * Display a list of resource
   */
  async index({ params }: HttpContext) {
    return Rating.query()
      .where('book_id', params.bookId)
      .preload('users', (query) => {
        query.select('id', 'username')
      })
      .orderBy('created_at', 'desc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, auth, response, params }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.bookId)
    const payload = await request.validateUsing(ratingValidator)
    const hasRated = await Rating.query()
      .where('user_id', user.id)
      .where('book_id', book.id)
      .first()

    if (hasRated) {
      return response.conflict({
        message: 'Vous avez déjà noté ce livre',
      })
    }

    const rating = await Rating.create({ ...payload, userId: user.id, bookId: book.id })
    return response.created(rating)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Rating.query()
      .where('id', params.id)
      .where('book_id', params.bookId)
      .preload('users', (query) => {
        query.select('id', 'username')
      })
      .firstOrFail()
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const rating = await Rating.query()
      .where('id', params.id)
      .where('book_id', params.bookId)
      .firstOrFail()
    if (rating.userId !== user.id) {
      return response.forbidden({
        message: 'Vous ne pouvez pas mettre à jour cette note',
      })
    }
    const payload = await request.validateUsing(ratingValidator)
    rating.merge(payload)
    await rating.save()
    return response.ok(rating)
  }
  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const rating = await Rating.query()
      .where('id', params.id)
      .where('book_id', params.bookId)
      .firstOrFail()
    if (rating.userId !== user.id) {
      return response.forbidden({
        message: 'Vous ne pouvez pas supprimer cette note',
      })
    }
    await rating.delete()
    return response.noContent()
  }
}
