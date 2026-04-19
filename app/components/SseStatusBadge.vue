<script setup lang="ts">
import type { EventSourceStatus } from '@vueuse/core'

const props = defineProps<{
  status: EventSourceStatus
}>()

const badge = computed(() => {
  return {
    CONNECTING: { text: 'Reconnecting', color: 'warning' },
    OPEN: { text: 'Live', color: 'success' },
    CLOSED: { text: 'Disconnected', color: 'error' },
  }[props.status || 'CLOSED'] as {
    text: string
    color: 'warning' | 'success' | 'error'
  }
})
</script>

<template>
  <UBadge class="font-bold rounded-full" :color="badge.color" variant="soft">
    <span
      v-if="status == 'OPEN'"
      style="
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #4ade80;
        animation: pulse 2s infinite;
      "
    />
    {{ badge.text }}
  </UBadge>
</template>
