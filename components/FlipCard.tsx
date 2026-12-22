'use client'

import { useState } from 'react'
import { Flashcard } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import DifficultyBadge from '@/components/DifficultyBadge'
import CardTypeBadge from '@/components/CardTypeBadge'

interface FlipCardProps {
  card: Flashcard
}

export default function FlipCard({ card }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const front = getMetafieldValue(card.metadata?.front)
  const back = getMetafieldValue(card.metadata?.back)
  const hint = getMetafieldValue(card.metadata?.hint)

  return (
    <div className="h-64">
      <div
        className={`flip-card h-full w-full cursor-pointer ${
          flipped ? 'flipped' : ''
        }`}
        onClick={() => setFlipped((f) => !f)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setFlipped((f) => !f)
          }
        }}
        aria-label="Flip flashcard"
      >
        <div className="flip-card-inner">
          {/* Front */}
          <div className="flip-card-face bg-white rounded-2xl shadow-card border border-ink/5 p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <CardTypeBadge cardType={card.metadata?.card_type} />
              <DifficultyBadge difficulty={card.metadata?.difficulty} />
            </div>
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="font-serif text-lg text-ink leading-snug">
                {front || 'Untitled card'}
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              {hint ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowHint((s) => !s)
                  }}
                  className="text-xs text-accent-dark font-medium hover:underline"
                >
                  {showHint ? 'Hide hint' : '💡 Show hint'}
                </button>
              ) : (
                <span />
              )}
              <span className="text-xs text-ink/40">Tap to flip</span>
            </div>
            {hint && showHint && (
              <p className="mt-2 text-xs text-ink/60 italic">{hint}</p>
            )}
          </div>

          {/* Back */}
          <div className="flip-card-face flip-card-back bg-ink text-parchment rounded-2xl shadow-card p-6 flex flex-col">
            <div className="flex-1 flex items-center justify-center text-center overflow-y-auto">
              <p className="font-sans text-base leading-relaxed">
                {back || 'No answer provided'}
              </p>
            </div>
            <span className="mt-3 text-xs text-parchment/50 text-right">
              Tap to flip back
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}