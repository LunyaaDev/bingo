import { sseHandler } from '~~/server/utils/sse/sseHandler'
import { getMatchStore } from '~~/server/utils/store/matchBingoStore'
import type { BingoMatchSseEvent } from '~~/shared/interfaces/BingoMatchSseEvent'

export default defineEventHandler(async (event) => {
  const { send, end } = sseHandler<BingoMatchSseEvent>(event)

  const boardId = getRouterParam(event, 'boardId')!
  const matchId = getRouterParam(event, 'matchId')!

  try {
    // Send an initial comment to establish the stream
    send({ type: 'welcome' })

    const match = getMatchStore(boardId, matchId)

    send({ type: 'player', players: match.getAll() })

    match.onChange(() => {
      send({ type: 'player', players: match.getAll() })
    })

    // Hold the handler open while the SSE connection is active.
    await new Promise<void>(() => {})
  } catch (error) {
    console.error('SSE Stream Error:', error)
    end()
  }
})
