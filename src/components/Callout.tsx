import type { ReactNode } from 'react'

type Kind = 'tip' | 'warn' | 'bad' | 'note'

const labels: Record<Kind, string> = {
  tip: 'Tip',
  warn: 'Heads up',
  bad: 'Avoid',
  note: 'Note',
}

type Props = {
  kind?: Kind
  label?: string
  children: ReactNode
}

export default function Callout({ kind = 'note', label, children }: Props) {
  return (
    <div className={`callout ${kind}`}>
      <span className="callout-icon">{label ?? labels[kind]}</span>
      <div>{children}</div>
    </div>
  )
}
