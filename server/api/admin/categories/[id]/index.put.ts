import db from "~/utils/db";
import { categorySchema } from "~/utils/validations";
import type { Session } from '~/types';



export default defineEventHandler(async (event)=>{
    await requireUserSession(event);
    const categoryId = getRouterParam(event, "id")
const session = await getUserSession(event) as unknown as Session;

    if(session?.user && session?.user?.role === 'ADMIN'){
        
        try{
            const body = await readBody(event);
            const parsed = categorySchema.parse(body);
            const category = await db.category.update({
                where: {
                    id: categoryId
                },
                data: {
                    name: parsed.name,
                }
            })
            return category

        }catch(error: any){
            throw createError({ statusCode: 400, statusMessage: error?.errors?.[0]?.message || 'Validation failed' })
        }
    }
    else{
        throw createError({ statusCode: 401, statusMessage: 'Unauthorized. You dont have admin access.' })
    }

})