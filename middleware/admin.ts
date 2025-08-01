export default defineNuxtRouteMiddleware(() => {
  const { user } = useUserSession()

  // If not admin, redirect
  // @ts-ignore
  if (user.value?.role !== 'ADMIN') {
    return navigateTo('/') // Or your 403 page
  }
})