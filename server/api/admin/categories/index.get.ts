import db from "~/utils/db";
import {Session} from '~/types';

export default defineEventHandler(async (event)=>{

    await requireUserSession(event);

    const session = await getUserSession(event) as unknown as Session;

    if(session?.user){
        const categories = await db.category.findMany({
            where: {
                userId: session.user.id
            }
        })
        return categories
    }
    else{
        throw createError({ statusCode: 401, statusMessage: 'Unauthorized. You dont have access.' })
    }
})