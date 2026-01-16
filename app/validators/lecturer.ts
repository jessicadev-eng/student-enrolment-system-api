import vine from '@vinejs/vine'
import {exists, unique} from '#validators/helpers/db'

export const createLecturerValidator = vine.compile(
    vine.object({
        FirstName: vine.string().trim(),
        LastName: vine.string().trim(),
        EmailAddress: vine.string().exists(unique('lecturers', 'EmailAddress', {caseInsensitive: true})),
    })
)

export const updateLecturerValidator = vine.compile(
    vine.object({
        FirstName: vine.string().trim(),
        LastName: vine.string().trim(),
        EmailAddress: vine.string().trim(),
    })
)