import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'
import Book from '#models/book'
import Author from '#models/author'
import Category from '#models/category'
import Publisher from '#models/publisher'

export default class extends BaseSeeder {
  async run() {
    // Retrieve all dependencies
    const authors = await Author.all()
    const categories = await Category.all()
    const publishers = await Publisher.all()

    // Create lookup maps
    const authorMap = new Map(
      authors.map((author) => [`${author.firstName} ${author.lastName}`, author.id])
    )

    const categoryMap = new Map(categories.map((category) => [category.name, category.id]))

    const publisherMap = new Map(publishers.map((publisher) => [publisher.name, publisher.id]))

    // Common excerpt URL
    const excerptUrl =
      'https://www.sunflowernsa.com/uploads/30/NDSUA1995SunflowerProductionGuide_2020HighRes.pdf'

    // Books data
    const books = [
      {
        title: 'One Piece - Tome 1',
        pagesCount: 208,
        summary:
          'Monkey D. Luffy rêve de devenir le roi des pirates et part à la recherche du légendaire trésor One Piece.',
        publicationYear: 2000,
        coverUrl: 'https://media.payot.ch/images/9782723488525/9782723488525_vue1.jpg?t=1776763630',
        author: 'Eiichiro Oda',
        category: 'Manga',
        publisher: 'Glénat',
        createdAt: '2026-10-30T09:30:00+01:00',
      },
      {
        title: "Harry Potter à l'école des sorciers",
        pagesCount: 320,
        summary:
          "Harry Potter découvre le jour de ses onze ans qu'il est un sorcier et rejoint l'école de magie Poudlard.",
        publicationYear: 1998,
        coverUrl:
          'https://static.fnac-static.com/multimedia/PE/Images/FR/NR/32/d5/ef/15717682/1507-1/tsp20260913170759/Harry-Potter-a-l-ecole-des-sorciers.jpg',
        author: 'J. K. Rowling',
        category: 'Roman',
        publisher: 'Gallimard',
        createdAt: '2026-09-30T09:30:00+01:00',
      },
      {
        title: 'Astérix le Gaulois',
        pagesCount: 48,
        summary:
          "Astérix et Obélix vivent dans un village gaulois qui résiste encore et toujours à l'envahisseur romain.",
        publicationYear: 1961,
        coverUrl: 'https://asterix.com/wp-content/uploads/2024/09/album-asterix-le-gaulois.png',
        author: 'René Goscinny',
        category: 'Bande dessinée',
        publisher: 'Hachette',
        createdAt: '2025-01-02T09:30:00+01:00',
      },
      {
        title: 'Le Petit Prince',
        pagesCount: 96,
        summary:
          "Un aviateur rencontre dans le désert un jeune prince venu d'une autre planète qui lui raconte son voyage.",
        publicationYear: 1946,
        coverUrl: 'https://images.noosfere.org/couv/g/gallimard010502-1991.jpg',
        author: 'Antoine de Saint-Exupéry',
        category: 'Livre',
        publisher: 'Gallimard',
        createdAt: '2026-05-24T09:30:00+01:00',
      },
      {
        title: 'Dragon Ball - Tome 1',
        pagesCount: 192,
        summary:
          "Son Goku rencontre Bulma et part avec elle à la recherche des sept Dragon Balls capables d'exaucer un souhait.",
        publicationYear: 1993,
        coverUrl:
          'https://thumb.wikimedia.org/wikipedia/it/thumb/3/3f/Dragon_Ball_cover_1.jpg/960px-Dragon_Ball_cover_1.jpg?utm_source=it.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        author: 'Akira Toriyama',
        category: 'Manga',
        publisher: 'Glénat',
        createdAt: '2026-10-29T09:30:00+01:00',
      },
      {
        title: '1984',
        pagesCount: 352,
        summary:
          'Dans une société totalitaire surveillée par Big Brother, Winston Smith commence à remettre en question le système.',
        publicationYear: 1950,
        coverUrl:
          'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/1984JLH1.jpg/250px-1984JLH1.jpg',
        author: 'George Orwell',
        category: 'Roman',
        publisher: 'Gallimard',
        createdAt: '2026-04-04T09:30:00+01:00',
      },
      {
        title: 'sunflower',
        pagesCount: 2000,
        summary:
          'Le tournesol (Helianthus annuus) est une plante originaire d’Amérique du Nord, facilement reconnaissable à sa grande fleur jaune qui suit généralement la direction du soleil lorsqu’elle est jeune. Il peut atteindre plusieurs mètres de hauteur et possède une longue tige ainsi que de grandes feuilles.',
        publicationYear: 2004,
        coverUrl:
          'https://upload.wikimedia.org/wikipedia/commons/d/d8/Helianthus_annuus_0001.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original',
        author: 'jaune fleur',
        category: 'Roman',
        publisher: 'Plantes',
        createdAt: '2023-10-30T09:30:00+01:00',
      },
    ]

    // Transform data and resolve foreign keys
    const payload = books.map(({ author, category, publisher, createdAt, ...book }) => {
      const authorId = authorMap.get(author)
      const categoryId = categoryMap.get(category)
      const publisherId = publisherMap.get(publisher)

      if (authorId === undefined || categoryId === undefined || publisherId === undefined) {
        throw new Error(`Missing relation for book: ${book.title}`)
      }

      return {
        ...book,
        excerptUrl,
        authorId,
        categoryId,
        publisherId,
        createdAt: DateTime.fromISO(createdAt),
      }
    })

    // Insert books
    await Book.createMany(payload)
  }
}
