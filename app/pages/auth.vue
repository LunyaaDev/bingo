<script setup lang="ts">
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'
import z from 'zod'

const { token, username } = await useAuth()
const route = useRoute()
const router = useRouter()

const fields: AuthFormField[] = [
  {
    name: 'name',
    type: 'text',
    label: 'Name',
    placeholder: 'Your name',
    required: true,
    defaultValue: username.value,
  },
]

const schema = z.object({
  name: z.string('Invalid name'),
})

type Schema = z.output<typeof schema>

function onSubmit(payload: FormSubmitEvent<Schema>) {
  username.value = payload.data.name

  const redirectTo = (route.query['to'] as string) || '/'
  router.push(redirectTo)
}
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 p-4">
    <UPageCard class="w-full max-w-md">
      <UAuthForm
        :schema="schema"
        title="Hello :)"
        description="Enter your username"
        icon="i-lucide-user"
        :fields="fields"
        @submit="onSubmit"
      />
    </UPageCard>
    {{ token }}
  </div>
</template>
