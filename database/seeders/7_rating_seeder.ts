import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Book from '#models/book'
import Rating from '#models/rating'

export default class extends BaseSeeder {
  async run() {
    // Retrieve all books
    const books = await Book.all()

    // Create lookup map
    const bookMap = new Map(books.map((book) => [book.title, book.id]))

    // Ratings data
    const ratings = [
      {
        book: 'One Piece - Tome 1',
        ratings: [5, 5, 4, 5, 5],
      },
      {
        book: "Harry Potter à l'école des sorciers",
        ratings: [5, 4, 5, 5],
      },
      {
        book: 'Astérix le Gaulois',
        ratings: [4, 5],
      },
      {
        book: 'Le Petit Prince',
        ratings: [5, 5, 2, 2],
      },
      {
        book: 'Dragon Ball - Tome 1',
        ratings: [5, 4, 5],
      },
      {
        book: '1984',
        ratings: [5, 4, 5],
      },
      {
        book: 'sunflower',
        ratings: [],
      },
    ]

    // Transform data and resolve foreign keys
    const payload = ratings.flatMap((entry) => {
      const bookId = bookMap.get(entry.book)

      if (bookId === undefined) {
        throw new Error(`Book not found: ${entry.book}`)
      }

      return entry.ratings.map((value) => ({
        bookId,
        userId: null,
        value,
      }))
    })

    // Insert ratings
    await Rating.createMany(payload)
  }
}
