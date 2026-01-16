import factory from '@adonisjs/lucid/factories'
import Lecturer from '#models/lecturer'

export const LecturerFactory = factory
  .define(Lecturer, async ({ faker }) => {

    const fName = faker.person.firstName()
    const lName = faker.person.lastName()
    const email = faker.internet.email({firstName: fName, lastName: lName, provider: 'lecturer.edu.au'})

    return {
      FirstName: fName,
      LastName: lName,
      EmailAddress: email,

    }
  })
  .build()