import Category from '#models/category'
import { categoryValidator, updateCategoryValidator } from '#validators/category'
import type { HttpContext } from '@adonisjs/core/http'

export default class CategoriesController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    return Category.query().orderBy('name', 'asc')
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const data = await request.validateUsing(categoryValidator)
    const cat = await Category.create(data)
    return response.created(cat)
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {
    return Category.query().where('id', params.id).preload('books').firstOrFail()
  }

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request, response }: HttpContext) {
    const category = await Category.findOrFail(params.id)
    const data = await request.validateUsing(updateCategoryValidator, {
      meta: { categoryId: category.id },
    })
    category.merge(data)
    await category.save()
    return response.ok(category)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const category = await Category.findOrFail(params.id)
    const book = await category.related('books').query().first()
    if (book) {
      return response.conflict({
        message: 'Cannot delete a category associated with books',
      })
    }
    await category.delete()
    return response.noContent()
  }
}
