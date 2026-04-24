import { readFileSync } from 'node:fs'

export default defineEventHandler(async (event) => {
  const boardId = getRouterParam(event, 'boardId')!

  if (!boardId.match(/^[a-zA-Z0-9]{4,}$/)) {
    throw createError({
      status: 404,
    })
  }

  try {
    const res = readFileSync(`./data/boards/${boardId}.json`)
    const json = JSON.parse(res.toString()) as {
      board: {
        name: string
        hasFree: boolean
        fields: [{ id: string; text: string }]
      }
    }
    return json
  } catch {
    throw createError({
      status: 404,
    })
  }
})
