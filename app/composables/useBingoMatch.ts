import { useEventSource, useLocalStorage } from '@vueuse/core'
import type {
  BingoMatchSseEvent,
  BingoMatchSsePlayerEvent,
} from '#shared/interfaces/BingoMatchSseEvent'
import type { BingoField } from '~~/shared/interfaces/BingoField'
import { requiredIndexesForBingo } from '~~/shared/utils/requiredIndexesForBingo'

export const useBingoMatch = async (boardId: string, matchId: string) => {
  const { token, username } = await useAuth()

  const matchFields = useLocalStorage(`matchfields-${boardId}/${matchId}`, [], {
    serializer: getJsonSerializer<BingoField[]>(),
  })

  // init matchFields
  if (!matchFields.value.length && import.meta.client) {
    console.log('hi')

    const res = await $fetch(`/api/bingo/${boardId}`)
    const fields = [...res.board.fields]
    for (let i = fields.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      // Swap elements using destructuring assignment
      if (fields[i] && fields[j])
        [fields[i], fields[j]] = [fields[j]!, fields[i]!]
    }
    matchFields.value = fields.slice(0, res.board.hasFree ? 24 : 25)
    matchFields.value.splice(12, 0, {
      id: 'free',
      text: 'Free!',
      checked: true,
    })
  }

  /**
   * toggle the check value of a field
   * @param id
   */
  const toggleFieldChecked = (id: string) => {
    const index = matchFields.value.findIndex((x) => x.id == id)
    if (matchFields.value[index])
      matchFields.value[index].checked = !matchFields.value[index].checked
  }

  // check for bingo
  const bingoCount = computed(() => {
    const checkedIndexes = matchFields.value
      .map((x, index) => (x.checked ? index : null))
      .filter((x) => x != null)

    let bingos = 0

    for (const requiredForBingo of requiredIndexesForBingo) {
      let matchingCount = 0
      for (let i = 0; i < 5; i++) {
        if (checkedIndexes.includes(requiredForBingo[i]!)) matchingCount++
      }
      if (matchingCount == 5) bingos++
    }
    return bingos
  })

  const updateBingos = async () => {
    await $fetch(`/api/bingo/${boardId}/${matchId}/bingo`, {
      method: 'POST',
      body: JSON.stringify({
        token: token.value,
        username: username.value,
        bingos: bingoCount.value,
      }),
    })
  }

  updateBingos()
  watch(bingoCount, () => {
    updateBingos()
  })

  // eventsource for server side events
  const {
    close: sseClose,
    status: sseStatus,
    data: sseData,
  } = useEventSource(`/api/bingo/${boardId}/${matchId}/stream`, [], {
    serializer: getJsonSerializer<BingoMatchSseEvent>(),
  })

  // read player events from sse
  const players = ref<BingoMatchSsePlayerEvent['players']>()
  watch(sseData, () => {
    if (sseData.value?.type == 'player') {
      players.value = sseData.value.players
    }
  })

  return {
    matchFields,
    bingoCount,
    toggleFieldChecked,
    players,
    sseStatus,
    sseClose,
  }
}
