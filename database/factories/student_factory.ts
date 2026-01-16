import factory from '@adonisjs/lucid/factories'
import Student from '#models/student'

export const StudentFactory = factory
  .define(Student, async ({ faker }) => {

    const fName = faker.person.firstName()
    const lName = faker.person.lastName()
    const email = faker.internet.email({firstName: fName, lastName: lName, provider: 'student.edu.au'})

    return {
      FirstName: fName,
      LastName: lName,
      EmailAddress: email,
    }
  })
  .build()