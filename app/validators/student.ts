import vine from '@vinejs/vine'
import {exists, unique} from '#validators/helpers/db'

export const createStudentValidator = vine.compile(
    vine.object({
        FirstName: vine.string().trim(),
        LastName: vine.string().trim(),
        EmailAddress: vine.string().exists(unique('students', 'EmailAddress', {caseInsensitive: true})),
    })
)

export const updateStudentValidator = vine.compile(
    vine.object({
        FirstName: vine.string().trim(),
        LastName: vine.string().trim(),
        EmailAddress: vine.string().trim(),
    })
)