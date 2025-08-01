import { z } from 'zod'

export const authSchema = z.object({
    name: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(8),
})


export const categorySchema = z.object({
    name: z.string().min(1, "Name is required"),
})

