<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const { copy, copied } = useClipboard()

const route = useRequestURL()

const url = computed(() => route.toString())
</script>

<template>
  <UModal>
    <UButton label="Share Match" color="neutral" variant="subtle" />
    <template #content>
      <div class="m-2">
        <Qrcode :value="url" variant="pixelated" />
        <div class="mb-2 flex justify-center">
          <UButton
            :trailing-icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
            :color="copied ? 'success' : 'neutral'"
            variant="soft"
            @click="copy(url)"
          >
            Copy URL
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>
