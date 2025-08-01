import { type User } from "@prisma/client";

export const sanitizedUser = async (user: User) => {
  const { hashedPassword, ...safeUser } = user
  return safeUser
}
