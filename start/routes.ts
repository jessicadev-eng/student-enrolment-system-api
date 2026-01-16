/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

const LecturersController = () => import ('#controllers/lecturers_controller')
const StudentsController = () => import ('#controllers/students_controller')
import { LecturerFactory } from '#database/factories/lecturer_factory'
import { StudentFactory } from '#database/factories/student_factory'
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
import AuthController from '#controllers/auth_controller'
import { register } from 'module'


router.group(() => {
  router.resource('lecturers', LecturersController).apiOnly
  router.resource('students', StudentsController).apiOnly
  router.get('/create-lecturers', async () => {
    await LecturerFactory.createMany(10)
  })

  router.get('/create-students', async() => {
    await StudentFactory.createMany(10)
  })

}).prefix('/api/v1')//http://localhost:3333/api/v1
.use(
  middleware.auth({
    guards: ['api'],
  })
)

router.group(() => {
  router.post('register', [AuthController, 'register'])
  router.post('login', [AuthController, 'login'])
  router.post('logout', [AuthController, 'logout'])
}).prefix('api/v1/user')



/*router.get('/lecturer', async () => {
  return {
    hello: 'world',
  }
})*/
