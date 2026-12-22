import Publisher from '#models/publisher'
import { publisherValidator, updatePublisherValidator } from '#validators/publisher'
import type { HttpContext } from '@adonisjs/core/http'

export default class PublishersController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    return Publisher.query().orderBy('name', 'asc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(publisherValidator)
    const publisher = await Publisher.create(data)
    return response.created(publisher)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Publisher.query().where('id', params.id).preload('books').firstOrFail()
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const publisher = await Publisher.findOrFail(params.id)
    const data = await request.validateUsing(updatePublisherValidator, {
      meta: { publisherId: publisher.id },
    })
    publisher.merge(data)
    await publisher.save()
    return response.ok(publisher)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const publisher = await Publisher.findOrFail(params.id)
    const book = await publisher.related('books').query().first()
    if (book) {
      return response.conflict({
        message: 'Cannot delete a publisher associated with books',
      })
    }
    await publisher.delete()
    return response.noContent()
  }
}
