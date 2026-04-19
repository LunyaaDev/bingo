export type BingoMatchSseEvent =
  | BingoMatchSseErrorEvent
  | BingoMatchSseWelcomeEvent
  | BingoMatchSsePlayerEvent

export interface BingoMatchSseErrorEvent {
  type: 'error'
}

export interface BingoMatchSseWelcomeEvent {
  type: 'welcome'
}

export interface BingoMatchSsePlayerEvent {
  type: 'player'
  players: {
    username: string
    bingos: number
  }[]
}
