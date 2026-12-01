import Author from '#models/author'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Author.createMany([
      { firstName: 'Eiichiro', lastName: 'Oda' },
      { firstName: 'J. K.', lastName: 'Rowling' },
      { firstName: 'René', lastName: 'Goscinny' },
      { firstName: 'Antoine', lastName: 'de Saint-Exupéry' },
      { firstName: 'Akira', lastName: 'Toriyama' },
      { firstName: 'George', lastName: 'Orwell' },
      { firstName: 'jaune', lastName: 'fleur' },
    ])
  }
}
