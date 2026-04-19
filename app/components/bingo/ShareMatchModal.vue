<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const props = defineProps<{
  boardId: string
  matchId: string
}>()

const { copy, copied } = useClipboard()

const url = computed(
  () => `https://lunyaa.dev/bingo/${props.boardId}/${props.matchId}`,
)
</script>

<template>
  <UModal>
    <UButton label="Share Match" color="neutral" variant="subtle" />
    <template #content>
      <div class="m-2">
        <Qrcode :value="url" variant="pixelated" />
        <div class="mb-2 flex justify-center">
          <UButton
            @click="copy(url)"
            :trailing-icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
            :color="copied ? 'success' : 'neutral'"
            variant="soft"
          >
            Copy URL
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>
