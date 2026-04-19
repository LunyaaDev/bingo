<script setup lang="ts">
import type { BingoField } from '#shared/interfaces/BingoField'

const props = defineProps<{ field: BingoField }>()
const emit = defineEmits(['click'])

const handleClick = async () => {
  emit('click')
}
</script>

<template>
  <UButton
    :active="props.field.checked"
    color="neutral"
    variant="outline"
    active-color="primary"
    active-variant="solid"
    class="aspect-square overflow-hidden text-center justify-center"
    @click="handleClick"
  >
    <span class="w-full text-center">
      {{ props.field.text }}
    </span>
  </UButton>
</template>
