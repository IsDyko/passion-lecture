import Book from '#models/book'
import Comment from '#models/comment'
import { commentsValidator } from '#validators/comment'
import type { HttpContext } from '@adonisjs/core/http'

export default class CommentsController {
  /**
   * Display a list of resource
   */
  async index({ params }: HttpContext) {
    return Comment.query()
      .where('book_id', params.bookId)
      .preload('users', (query) => {
        query.select('id', 'username')
      })
      .orderBy('created_at', 'desc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.bookId)
    const payload = await request.validateUsing(commentsValidator)
    const comment = await Comment.create({ ...payload, userId: user.id, bookId: book.id })
    return response.created(comment)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Comment.query()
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
    const comment = await Comment.query()
      .where('id', params.id)
      .where('book_id', params.bookId)
      .firstOrFail()
    if (comment.userId !== user.id) {
      return response.forbidden({
        message: 'Vous ne pouvez pas mettre à jour ce commentaire',
      })
    } else {
      const payload = await request.validateUsing(commentsValidator)
      comment.merge(payload)
      await comment.save()
      return response.ok(comment)
    }
  }

  /**
   * Delete record
   */
  async destroy({ params, response, auth }: HttpContext) {
    const user = auth.getUserOrFail()
    const comment = await Comment.query()
      .where('id', params.id)
      .where('book_id', params.bookId)
      .firstOrFail()
    if (comment.userId !== user.id && user.role !== 'admin') {
      return response.forbidden({
        message: 'Vous ne pouvez pas supprimer ce commentaire',
      })
    }
    await comment.delete()
    return response.noContent()
  }
}
