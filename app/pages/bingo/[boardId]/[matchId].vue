<script setup lang="ts">
const route = useRoute()

const boardId = route.params.boardId! as string
const matchId = route.params.matchId! as string

const {
  matchFields,
  toggleFieldChecked,
  bingoCount,
  sseClose,
  sseStatus,
  players,
} = await useBingoMatch(boardId, matchId)

// disconnect match sse

onBeforeUnmount(() => sseClose())
</script>

<template>
  <UContainer>
    <div class="text-center mt-2">
      <div class="text-6xl">{{ boardId }}</div>
      <div class="text-2xl">MatchId: {{ matchId }}</div>
      <BingoShareMatchModal
        class="mt-3 mb-1"
        :board-id="boardId"
        :match-id="matchId"
      />
    </div>

    <div class="text-center text-5xl h-12">
      <span v-if="bingoCount != 0" class="w-full">
        BINGO
        <span v-if="bingoCount > 1" class="text-2xl"> {{ bingoCount }}x </span>
      </span>
    </div>

    <div class="grid grid-cols-5 gap-4 pt-4">
      <BingoField
        v-for="field in matchFields"
        :key="field.id"
        :field="field"
        @click="() => toggleFieldChecked(field.id)"
      />
    </div>

    <div class="pt-8">
      <div class="flex justify-end">
        <SseStatusBadge :status="sseStatus" />
      </div>
      <div class="text-center text-3xl">Players:</div>
      <div v-for="player in players" :key="player.username" class="flex gap-4">
        <div class="basis-1/2 text-right">{{ player.username }}</div>
        <div class="basis-1/2 text-left">
          <span v-if="player.bingos != 0" class="w-full text-green-500">
            BINGO
            <span v-if="player.bingos > 1"> {{ player.bingos }}x </span>
          </span>
        </div>
      </div>
    </div>
  </UContainer>
</template>
