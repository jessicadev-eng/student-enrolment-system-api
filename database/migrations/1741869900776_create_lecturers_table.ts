import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'lecturers'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('LecturerID')
      table.string('FirstName', 50)//.notNullable
      table.string('LastName', 50)//.notNullable
      table.string('EmailAddress', 90)//.notNullable().unique()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}