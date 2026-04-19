import z from 'zod'

export const schema = z.object({
  token: z.string(),
  username: z.string(),
  bingos: z.number(),
})
export type Type = z.infer<typeof schema>

export default defineEventHandler(async (event) => {
  const bodyRaw = await readBody(event)
  const { data: body, error } = schema.safeParse(bodyRaw)
  if (error) {
    throw createError({
      statusCode: 400,
    })
  }

  const boardId = getRouterParam(event, 'boardId')!
  const matchId = getRouterParam(event, 'matchId')!

  const match = getMatchStore(boardId, matchId)
  match.setBingos(body)
})
