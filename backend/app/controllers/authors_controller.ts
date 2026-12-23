import Author from '#models/author'
import { authorValidator, updateAuthorValidator } from '#validators/author'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthorsController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    return Author.query().orderBy('last_name', 'asc').orderBy('first_name', 'asc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(authorValidator)
    const author = await Author.create(payload)
    return response.created(author)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Author.query().where('id', params.id).preload('books').firstOrFail()
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const payload = await request.validateUsing(updateAuthorValidator)
    author.merge(payload)
    await author.save()
    return response.ok(author)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const author = await Author.findOrFail(params.id)
    const book = await author.related('books').query().first()
    if (book) {
      return response.conflict({
        message: 'Cannot delete an author associated with books',
      })
    }
    await author.delete()
    return response.noContent()
  }
}
