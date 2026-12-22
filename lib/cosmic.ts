import { createBucketClient } from '@cosmicjs/sdk'
import { Deck, Flashcard, StudyTip, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getDecks(): Promise<Deck[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'decks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Deck[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch decks')
  }
}

export async function getDeck(slug: string): Promise<Deck | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'decks', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.object as Deck
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch deck')
  }
}

export async function getFlashcards(): Promise<Flashcard[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'flashcards' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Flashcard[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch flashcards')
  }
}

export async function getFlashcardsByDeck(deckId: string): Promise<Flashcard[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'flashcards', 'metadata.deck': deckId })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Flashcard[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch flashcards for deck')
  }
}

export async function getStudyTips(): Promise<StudyTip[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'study-tips' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as StudyTip[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch study tips')
  }
}