import { EventEmitter } from 'events'

export class MatchStore {
  private emitter = new EventEmitter()
  private data = new Map<string, { username: string; bingos: number }>()

  setBingos(opts: { token: string; username: string; bingos: number }) {
    this.data.set(opts.token, {
      username: opts.username,
      bingos: opts.bingos,
    })
    this.emitter.emit('change')
  }

  getAll() {
    return [...this.data.values()]
  }

  onChange(cb: () => void) {
    this.emitter.on('change', cb)
  }
}

export const matchStore = new Map<string, MatchStore>()

export const getMatchStore = (boardId: string, matchId: string) => {
  const key = `${boardId}/${matchId}`
  let match = matchStore.get(key)
  if (!match) {
    match = new MatchStore()
    matchStore.set(key, match)
  }
  return match
}
