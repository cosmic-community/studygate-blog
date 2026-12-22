import { getMetafieldValue } from '@/lib/cosmic'

interface CardTypeBadgeProps {
  cardType?: unknown
}

export default function CardTypeBadge({ cardType }: CardTypeBadgeProps) {
  const value = getMetafieldValue(cardType)
  if (!value) return null

  return (
    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/10 text-accent-dark">
      {value}
    </span>
  )
}