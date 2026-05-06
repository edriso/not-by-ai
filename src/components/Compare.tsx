import type { ReactNode } from 'react'

type Props = {
  badLabel?: string
  goodLabel?: string
  bad: ReactNode
  good: ReactNode
}

export default function Compare({
  badLabel = 'Avoid',
  goodLabel = 'Better',
  bad,
  good,
}: Props) {
  return (
    <div className="compare">
      <div className="compare-card bad">
        <p className="compare-label">{badLabel}</p>
        {bad}
      </div>
      <div className="compare-card good">
        <p className="compare-label">{goodLabel}</p>
        {good}
      </div>
    </div>
  )
}
