import type { HttpContext } from '@adonisjs/core/http'
import User from "#models/user"
import { messages } from '@vinejs/vine/defaults'

export default class AuthController {
    async register({request, response}: HttpContext){
        const { email, password, fullName } = request.only(['email', 'password', 'fullName'])

        const newUser  = new User()
        newUser.email = email
        newUser.password = password
        newUser.fullName = fullName

        await newUser.save()

        return await User.accessTokens.create(newUser)
    }
    async login({request, response}: HttpContext){
        const { email, password } = request.only(['email', 'password'])
        const user = await User.verifyCredentials(email, password)
        return await User.accessTokens.
        create(user)
    }
    async logout({auth, response}: HttpContext){
        const user = await auth.authenticate()
        const token = auth.user?.currentAccessToken.identifier
        if(!token){
            return response.badRequest({message: 'Token not found'})
        }
        await User.accessTokens.delete(user, token)
        return response.ok({message: 'Logged Out'})
    }
}
