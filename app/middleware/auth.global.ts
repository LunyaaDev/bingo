export default defineNuxtRouteMiddleware(async (to, _from) => {
  const { username } = await useAuth()
  const route = useRoute()

  if (!import.meta.client) {
    return
  }

  if (to.path.startsWith('/auth')) {
    return
  }

  if (!username.value) return navigateTo(`/auth?to=${route.path}`)
})
