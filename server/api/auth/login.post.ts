import { sanitizedUser } from "~/server/utils/auth";
import db from "~/utils/db";
import { authSchema } from "~/utils/validations";

export default defineEventHandler(async (event)=>{

    let email: string, password: string;
    try {
        const body = await readBody(event);
        const parsed = authSchema.parse(body);
        email = parsed.email;
        password = parsed.password;
    } catch (error: any) {
        throw createError({ statusCode: 400, statusMessage: error?.errors?.[0]?.message || 'Validation failed' });
    }
    const existingUser = await db.user.findUnique({
        where: {
            email,
        },
    })
    if (!existingUser) {
        throw createError({ statusCode: 400, statusMessage: 'Invalid email or passwordd' })
    }

    if(!existingUser.hashedPassword){
        const connectedOAuthAccount = await db.oauthAccount.findFirst({
            where: {
                userId: existingUser.id,
    }
        })
        if(connectedOAuthAccount){
            const oAuthProvider = connectedOAuthAccount.providerId
            throw createError({ statusCode: 400, statusMessage: `Account Connected with ${oAuthProvider}. Please login with ${oAuthProvider}` })
        }
    }
    if(existingUser.hashedPassword){
    const isPasswordCorrect = await verifyPassword(existingUser.hashedPassword, password)
    if (!isPasswordCorrect) {
        throw createError({ statusCode: 400, statusMessage: 'Invalid email or password' })
    }
    const safeUser = await sanitizedUser(existingUser)
    await setUserSession(event, { user: safeUser })
    return safeUser
}
})