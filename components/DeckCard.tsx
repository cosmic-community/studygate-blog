import Link from 'next/link'
import { Deck } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface DeckCardProps {
  deck: Deck
  cardCount?: number
}

export default function DeckCard({ deck, cardCount }: DeckCardProps) {
  const description = getMetafieldValue(deck.metadata?.description)
  const genre = getMetafieldValue(deck.metadata?.genre)
  const coverImage = deck.metadata?.cover_image

  return (
    <Link
      href={`/decks/${deck.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-card border border-ink/5 hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="h-40 bg-ink-light relative overflow-hidden">
        {coverImage?.imgix_url ? (
          <img
            src={`${coverImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={deck.title}
            width={400}
            height={200}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl">
            📂
          </div>
        )}
        {genre && (
          <span className="absolute top-3 left-3 bg-gold text-ink text-xs font-semibold px-2.5 py-1 rounded-full">
            {genre}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-accent-dark transition-colors">
          {deck.title}
        </h3>
        {description && (
          <p className="mt-1.5 text-sm text-ink/60 line-clamp-2">
            {description}
          </p>
        )}
        {typeof cardCount === 'number' && (
          <p className="mt-3 text-xs font-medium text-accent-dark">
            {cardCount} card{cardCount === 1 ? '' : 's'}
          </p>
        )}
      </div>
    </Link>
  )
}