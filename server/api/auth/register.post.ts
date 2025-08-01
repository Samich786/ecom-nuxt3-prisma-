import { sanitizedUser } from "~/server/utils/auth";
import { authSchema } from "~/utils/validations";
import db from "~/utils/db";

export default defineEventHandler(async (event) => {
  let email: string, password: string;
  try {
    const body = await readBody(event);
    const parsed = authSchema.parse(body);
    email = parsed.email;
    password = parsed.password;
  } catch (error: any) {
    throw createError({
      statusCode: 400,
      statusMessage: error?.errors?.[0]?.message || "Validation failed",
    });
  }
  const hashedPassword = await hashPassword(password);
  let existingUser = await db.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: "User already exists",
    });
  }

  const newUser = await db.user.create({
    data: {
      email,
      name,
      hashedPassword,
    },
  });

  const safeUser = await sanitizedUser(newUser);
  await setUserSession(event, { user: safeUser });

  return safeUser;
});
