import { type MouseEvent } from 'react'

export interface GreetingProps {
  readonly jsxMessage: string
  onActivate(event: MouseEvent<HTMLElement>): void
}

export function GreetingCard({ jsxMessage, onActivate }: GreetingProps) {
  return (
    <section data-testid="greeting-card" aria-label={jsxMessage}>
      <button type="button" onClick={onActivate}>
        {jsxMessage}
      </button>
    </section>
  )
}
