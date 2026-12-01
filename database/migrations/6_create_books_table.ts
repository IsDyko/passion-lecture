import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'books'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').unsigned()

      table.string('title').notNullable()
      table.integer('pages_count').notNullable().unsigned()
      table.text('excerpt_url')
      table.text('summary').notNullable()
      table.smallint('publication_year').notNullable().unsigned()
      table.text('cover_url')

      // Links
      table
        .integer('author_id')
        .unsigned()
        .references('id')
        .inTable('authors')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE')
      table
        .integer('category_id')
        .unsigned()
        .references('id')
        .inTable('categories')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE')
      table
        .integer('publisher_id')
        .unsigned()
        .references('id')
        .inTable('publishers')
        .onDelete('RESTRICT')
        .onUpdate('CASCADE')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
