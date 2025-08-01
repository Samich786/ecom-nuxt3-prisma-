import type ts from "typescript";

// middleware/auth.ts
export default defineNuxtRouteMiddleware(async (to) => {
  const { loggedIn,user, fetch: refreshSession } = useUserSession();

  // Fetch session data for both server and client
  await refreshSession();

  // Skip redirect loop for login page
  if (to.path === '/auth/login' && !loggedIn.value) {
    return;
  }

  // Redirect unauthenticated users to login
  if (!loggedIn.value && to.path !== '/auth/login') {
    return navigateTo('/auth/login', { redirectCode: 302 });
  }

  // Redirect authenticated users away from login
  // @ts-ignore
  if (loggedIn.value && user.value?.role !== 'ADMIN' && to.path === '/auth/login' || to.path === '/auth/register') {
    return navigateTo('/', { redirectCode: 302 });
  }
  // @ts-ignore
  if(loggedIn.value && user.value?.role === 'ADMIN' && to.path === '/auth/login' || to.path === '/auth/register') {
    return navigateTo('/admin', { redirectCode: 302 });
  }
});