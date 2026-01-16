import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Lecturer extends BaseModel {
  @column({ isPrimary: true, columnName: 'LecturerID' })
  declare LecturerID: number

  @column({columnName: 'FirstName'})
  declare FirstName: String

  @column({columnName: 'LastName'})
  declare LastName: String

  @column({columnName: 'EmailAddress'})
  declare EmailAddress: String

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}