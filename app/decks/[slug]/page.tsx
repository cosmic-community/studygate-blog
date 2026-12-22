// app/decks/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDeck, getFlashcardsByDeck } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import FlipCard from '@/components/FlipCard'

export default async function DeckPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const deck = await getDeck(slug)

  if (!deck) {
    notFound()
  }

  const cards = await getFlashcardsByDeck(deck.id)
  const description = getMetafieldValue(deck.metadata?.description)
  const genre = getMetafieldValue(deck.metadata?.genre)
  const coverImage = deck.metadata?.cover_image

  return (
    <div>
      {/* Deck header */}
      <section className="bg-ink text-parchment">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <Link
            href="/decks"
            className="text-sm text-parchment/60 hover:text-gold transition-colors"
          >
            ← Back to decks
          </Link>
          <div className="mt-4 flex flex-col sm:flex-row items-start gap-6">
            {coverImage?.imgix_url && (
              <img
                src={`${coverImage.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
                alt={deck.title}
                width={200}
                height={200}
                className="w-32 h-32 rounded-2xl object-cover shadow-card"
              />
            )}
            <div>
              {genre && (
                <span className="bg-gold text-ink text-xs font-semibold px-2.5 py-1 rounded-full">
                  {genre}
                </span>
              )}
              <h1 className="mt-2 font-serif text-3xl font-bold">
                {deck.title}
              </h1>
              {description && (
                <p className="mt-2 text-parchment/70 max-w-2xl">{description}</p>
              )}
              <p className="mt-3 text-sm text-gold font-medium">
                {cards.length} card{cards.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {cards.length === 0 ? (
          <p className="text-ink/50">No flashcards in this deck yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <FlipCard key={card.id} card={card} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}