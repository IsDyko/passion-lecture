import Publisher from '#models/publisher'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    // Write your database queries inside the run method
    await Publisher.createMany([
      { name: 'Glénat' },
      { name: 'Gallimard' },
      { name: 'Hachette' },
      { name: 'Plantes' },
    ])
  }
}
