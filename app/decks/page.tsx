import { getDecks, getFlashcards } from '@/lib/cosmic'
import DeckCard from '@/components/DeckCard'

export const metadata = {
  title: 'Study Decks — Flashy Lit',
}

export default async function DecksPage() {
  const [decks, flashcards] = await Promise.all([getDecks(), getFlashcards()])

  const countByDeck = (deckId: string) =>
    flashcards.filter((c) => c.metadata?.deck?.id === deckId).length

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-ink">Study Decks</h1>
      <p className="mt-2 text-ink/60">
        Choose a deck to start revising. Each deck groups cards by genre and
        topic from the GCE O.L English Literature syllabus.
      </p>

      {decks.length === 0 ? (
        <p className="mt-8 text-ink/50">No decks available yet.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              cardCount={countByDeck(deck.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}