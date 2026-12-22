import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    // Authentication
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
        router.post('logout', [controllers.AccessTokens, 'destroy']).use(middleware.auth())
      })
      .prefix('auth')
      .as('auth')

    // Account
    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.patch('profile', [controllers.Profile, 'update'])
        router.delete('profile', [controllers.Profile, 'destroy'])

        // Personal library
        router.get('books', [controllers.Library, 'index'])
        router.post('books/:bookId', [controllers.Library, 'store'])
        router.delete('books/:bookId', [controllers.Library, 'destroy'])
      })
      .prefix('account')
      .as('account')
      .use(middleware.auth())

    // Authors
    router
      .resource('authors', controllers.Authors)
      .apiOnly()
      .use(['store', 'update', 'destroy'], [middleware.auth(), middleware.admin()])

    // Categories
    router
      .resource('categories', controllers.Categories)
      .apiOnly()
      .use(['store', 'update', 'destroy'], [middleware.auth(), middleware.admin()])

    // Publishers
    router
      .resource('publishers', controllers.Publishers)
      .apiOnly()
      .use(['store', 'update', 'destroy'], [middleware.auth(), middleware.admin()])

    // Books
    router
      .resource('books', controllers.Books)
      .apiOnly()
      .use(['store', 'update', 'destroy'], [middleware.auth(), middleware.admin()])

    // Comments
    router
      .resource('books.comments', controllers.Comments)
      .apiOnly()
      .params({ books: 'bookId' })
      .use(['store', 'update', 'destroy'], middleware.auth())

    // Ratings
    router
      .resource('books.ratings', controllers.Ratings)
      .apiOnly()
      .params({ books: 'bookId' })
      .use(['store', 'update', 'destroy'], middleware.auth())
  })
  .prefix('/api/v1')
