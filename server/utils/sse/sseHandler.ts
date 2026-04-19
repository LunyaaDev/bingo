import { H3Event } from '#imports'

export const sseHandler = <T extends Object>(
  event: H3Event,
  opts?: { onClose?: () => void },
) => {
  // Set headers for SSE
  setHeaders(event, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  })

  // call onClose on disconnect
  event.node.req.on('close', () => {
    if (opts?.onClose) opts?.onClose()
  })

  return {
    send: (data: T) => {
      const string = JSON.stringify(data)
      event.node.res.write(`data: ${string}\n\n`)
    },
    end: event.node.res.end,
  }
}
