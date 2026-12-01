import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Book from '#models/book'
import Comment from '#models/comment'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    // Retrieve all books
    const books = await Book.all()

    // Retrieve all users
    const user = await User.findByOrFail('email', 'test@test.ch')

    // Create lookup map
    const bookMap = new Map(books.map((book) => [book.title, book.id]))

    // Comments data
    const comments = [
      {
        book: 'One Piece - Tome 1',
        comments: ['Un excellent début de série.', 'Très drôle et captivant.'],
      },
      {
        book: "Harry Potter à l'école des sorciers",
        comments: ['Un classique de la fantasy.', 'Très agréable à lire.'],
      },
      {
        book: 'Astérix le Gaulois',
        comments: ['Toujours aussi drôle.', 'Une BD incontournable.'],
      },
      {
        book: 'Le Petit Prince',
        comments: [
          'Une histoire magnifique.',
          'Simple mais très profonde.',
          'Tom : Il est bien comme dirait le big D',
          'grg : rgegegreg',
        ],
      },
      {
        book: 'Dragon Ball - Tome 1',
        comments: ['Un manga culte.', "Très bon mélange d'aventure et d'humour."],
      },
      {
        book: '1984',
        comments: ['Un roman marquant.', 'Très intéressant sur la surveillance et le pouvoir.'],
      },
      {
        book: 'sunflower',
        comments: [],
      },
    ]

    // Transform data and resolve foreign keys
    const payload = comments.flatMap((entry) => {
      const bookId = bookMap.get(entry.book)

      if (bookId === undefined) {
        throw new Error(`Book not found: ${entry.book}`)
      }

      return entry.comments.map((content) => ({
        bookId,
        userId: user.id,
        content,
      }))
    })

    await Comment.createMany(payload)
  }
}
