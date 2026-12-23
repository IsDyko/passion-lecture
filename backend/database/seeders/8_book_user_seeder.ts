import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Book from '#models/book'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    // Retrieve all books and users
    const books = await Book.all()
    const users = await User.all()

    // Create lookup maps
    const bookMap = new Map(books.map((book) => [book.title, book.id]))

    const userMap = new Map(users.map((user) => [user.email, user]))

    // User libraries data
    const libraries = [
      {
        email: 'test@test.ch',
        books: [
          'Le Petit Prince',
          'Dragon Ball - Tome 1',
          'One Piece - Tome 1',
          'Astérix le Gaulois',
          "Harry Potter à l'école des sorciers",
        ],
      },
    ]

    // Populate pivot table
    for (const library of libraries) {
      const user = userMap.get(library.email)

      if (!user) {
        throw new Error(`User not found: ${library.email}`)
      }

      const bookIds = library.books.map((title) => {
        const bookId = bookMap.get(title)

        if (bookId === undefined) {
          throw new Error(`Book not found: ${title}`)
        }

        return bookId
      })

      await user.related('books').sync(bookIds, false)
    }
  }
}
