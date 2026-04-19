import { useLocalStorage } from '@vueuse/core'

export const useAuth = async () => {
  const token = useLocalStorage('token', '')
  const username = useLocalStorage('username', '')

  // generate token on client if not set
  if (import.meta.client && !token.value) {
    token.value = crypto.randomUUID()
  }

  return {
    token,
    username,
  }
}
