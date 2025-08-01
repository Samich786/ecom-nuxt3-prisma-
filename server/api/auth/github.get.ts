import db from "~/utils/db";
import { sanitizedUser } from "~/server/utils/auth";

export default defineOAuthGitHubEventHandler({
  config: {
    emailRequired: true,
  },
  async onSuccess(event, { user }) {
    if (!user.email) {
      throw new Error("GitHub account does not have an email address.");
    }
    let currentUser = await db.user.findUnique({
      where: {
        email: user.email, // fixed typo: "eamil" -> "email"
      },
    });

    if (!currentUser) {
      currentUser = await db.user.create({
        data: {
          email: user.email,
          name: user.name,
          avatarUrl: user.avatar_url,
        },
      });
    }

    const oAuthAccount = await db.oauthAccount.findFirst({
      where: {
        userId: currentUser.id,
      },
    });

    if (!oAuthAccount) {
      await db.oauthAccount.create({
        data: {
          userId: currentUser.id,
          providerId: "github",
          providerUserId: user.id + "",
        },
      });
    }

    const safeUser = await sanitizedUser(currentUser);
    await setUserSession(event, { user: safeUser });

    return sendRedirect(event, "/admin");
  },

  onError(event, error) {
    console.error("GitHub OAuth error:", error);
    return sendRedirect(event, "/auth/login");
  },
});
