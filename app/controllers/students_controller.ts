import Student from '#models/student'
import { createStudentValidator, updateStudentValidator } from '#validators/student'
import type { HttpContext } from '@adonisjs/core/http'

export default class StudentsController {
  /**
   * Display a list of resource
   */
  async index({ }: HttpContext) {
    const students = await Student.all()
    return students
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const fname = request.input('FirstName')
    const lname = request.input('LastName')
    const email = request.input('EmailAddress')

    const payload = await request.validateUsing(createStudentValidator)

    await Student.create(payload)

    /*const lect = await Lecturer.create({
      FirstName: fname,
      LastName: lname,
      EmailAddress: email
    }) */
    return response.ok(`Student ${fname}, ${lname} was created succesfully`)
  }

  /**
   * Show individual record
   */
  async show({ response, params }: HttpContext) {

    try{
      const student = await Student.findOrFail(params.id)
      return student
    }catch(ModelNotFoundException){
      return response.notFound(`Student With ID: ${params.id} was not found`)
    }
  }


/**
   * Handle form submission for the edit action
   */
  async update({params, request, response}: HttpContext) {

    const fName = request.input('FirstName')
    const lName = request.input('LastName')
    const email = request.input('EmailAddress')

    let student: Student

    try {
      student = await Student.findOrFail(params.id)
  
    } catch(ModelNotFoundException) {
      // Return a 404 response if the student is not found
      return response.notFound(`Student with ID ${params.id} not found`)
    }
    const payload = request.all()

    if(request.method() === 'PUT')
    {
     await request.validateUsing(updateStudentValidator)
    }
    await student.merge(payload).save()

    return response.ok(`Lecturer ${params.id} ${fName} ${lName} was updated succesfully`)
  }

  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const id = params.id
    try {
      const lect = await Student.findOrFail(id)

      await lect.delete()
      return response.ok(`Student ${id} was deleted successfully`)
    } catch (ModelNotFoundException) {
      return response.notFound(`Student with ID ${id} not found`)
    }
  }
}