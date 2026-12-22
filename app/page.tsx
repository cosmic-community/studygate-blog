import Link from 'next/link'
import { getDecks, getFlashcards, getStudyTips } from '@/lib/cosmic'
import DeckCard from '@/components/DeckCard'

export default async function HomePage() {
  const [decks, flashcards, tips] = await Promise.all([
    getDecks(),
    getFlashcards(),
    getStudyTips(),
  ])

  const countByDeck = (deckId: string) =>
    flashcards.filter((c) => c.metadata?.deck?.id === deckId).length

  return (
    <div>
      {/* Hero */}
      <section className="bg-ink text-parchment">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <span className="text-5xl">📚</span>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-bold tracking-tight">
            Master English Literature
          </h1>
          <p className="mt-4 text-lg text-parchment/70 max-w-2xl mx-auto">
            Flashy Lit comes preloaded with a full suite of flashcards for the
            GCE Ordinary Level English Literature exam. Flip, learn, and revise
            everything you need — nothing outside the syllabus.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/decks"
              className="bg-gold text-ink font-semibold px-6 py-3 rounded-full hover:bg-gold/90 transition-colors"
            >
              Browse Decks
            </Link>
            <Link
              href="/flashcards"
              className="bg-accent text-white font-semibold px-6 py-3 rounded-full hover:bg-accent-dark transition-colors"
            >
              Start Studying
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-8 text-sm text-parchment/60">
            <div>
              <span className="block text-2xl font-bold text-gold">
                {decks.length}
              </span>
              Decks
            </div>
            <div>
              <span className="block text-2xl font-bold text-gold">
                {flashcards.length}
              </span>
              Flashcards
            </div>
            <div>
              <span className="block text-2xl font-bold text-gold">
                {tips.length}
              </span>
              Study Tips
            </div>
          </div>
        </div>
      </section>

      {/* Decks */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Study Decks
          </h2>
          <Link
            href="/decks"
            className="text-sm font-medium text-accent-dark hover:underline"
          >
            View all →
          </Link>
        </div>
        {decks.length === 0 ? (
          <p className="text-ink/50">No decks available yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {decks.slice(0, 6).map((deck) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                cardCount={countByDeck(deck.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Study Tips CTA */}
      <section className="bg-white border-y border-ink/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center">
          <span className="text-3xl">🎓</span>
          <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
            Exam-Ready Study Tips
          </h2>
          <p className="mt-2 text-ink/60 max-w-xl mx-auto">
            Curated advice to help you analyse texts, structure essays, and
            tackle the exam with confidence.
          </p>
          <Link
            href="/study-tips"
            className="inline-block mt-6 bg-accent text-white font-semibold px-6 py-3 rounded-full hover:bg-accent-dark transition-colors"
          >
            Read Study Tips
          </Link>
        </div>
      </section>
    </div>
  )
}