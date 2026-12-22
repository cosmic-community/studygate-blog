import { getFlashcards } from '@/lib/cosmic'
import FlipCard from '@/components/FlipCard'

export const metadata = {
  title: 'All Flashcards — Flashy Lit',
}

export default async function FlashcardsPage() {
  const flashcards = await getFlashcards()

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-ink">All Flashcards</h1>
      <p className="mt-2 text-ink/60">
        Tap any card to flip it. {flashcards.length} card
        {flashcards.length === 1 ? '' : 's'} across the entire syllabus.
      </p>

      {flashcards.length === 0 ? (
        <p className="mt-8 text-ink/50">No flashcards available yet.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashcards.map((card) => (
            <FlipCard key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  )
}