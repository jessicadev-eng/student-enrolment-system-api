import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Student extends BaseModel {
  @column({ isPrimary: true, columnName: 'StudentID'})
  declare StudentID: number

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