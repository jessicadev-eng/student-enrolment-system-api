import Lecturer from '#models/lecturer'
import { createLecturerValidator, updateLecturerValidator } from '#validators/lecturer'
import type { HttpContext } from '@adonisjs/core/http'

export default class LecturersController {
  /**
   * Display a list of resource
   */
  async index({}: HttpContext) {
    const lecturers = await Lecturer.all()
    return lecturers
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response }: HttpContext) {
    const fname = request.input('FirstName')
    const lname = request.input('LastName')
    const email = request.input('EmailAddress')

    const payload = await request.validateUsing(createLecturerValidator)

    await Lecturer.create(payload)

    /*const lect = await Lecturer.create({
      FirstName: fname,
      LastName: lname,
      EmailAddress: email
    }) */
    return response.ok(`Lecturer ${fname}, ${lname} was created succesfully`)
  }

  /**
   * Show individual record
   */
  async show({ response, params }: HttpContext) {


    try{
      const lecturer = await Lecturer.findOrFail(params.id)
      return lecturer
    }catch (ModelNotFoundException){
      return response.notFound(`LEcturer with ID: ${params.id} was not found`)
    }
  }

  /**
   * Handle form submission for the edit action
   */
  async update({params, request, response}: HttpContext) {

    const fName = request.input('FirstName')
    const lName = request.input('LastName')
    const email = request.input('EmailAddress')

    let lect: Lecturer

    try {
      lect = await Lecturer.findOrFail(params.id)
  
    } catch(ModelNotFoundException) {
      // Return a 404 response if the lecturer is not found
      return response.notFound(`Lecturer with ID ${params.id} not found`)
    }
    const payload = request.all()

    if(request.method() === 'PUT')
    {
     await request.validateUsing(updateLecturerValidator)
    }
    await lect.merge(payload).save()

    return response.ok(`Lecturer ${params.id} ${fName} ${lName} was updated succesfully`)
  }
  /**
   * Delete record
   */
  async destroy({ params, response }: HttpContext) {
    const id = params.id
    try{
      const lect = await Lecturer.findOrFail(id)

      await lect.delete()
      return response.ok(`Lecturer ${id} was deleted successfully`)
    }catch(ModelNotFoundException){
      return response.notFound(`Lecturer with ID ${id} not found`)
    }
    
  }
}