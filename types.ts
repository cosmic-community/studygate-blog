export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export type CardDifficulty = 'Easy' | 'Medium' | 'Hard';
export type CardType = 'Term' | 'Quote' | 'Concept' | 'Question';

export interface Deck extends CosmicObject {
  type: 'decks';
  metadata: {
    title?: string;
    description?: string;
    genre?: string;
    cover_image?: CosmicImage;
  };
}

export interface Flashcard extends CosmicObject {
  type: 'flashcards';
  metadata: {
    front?: string;
    back?: string;
    hint?: string;
    deck?: Deck;
    difficulty?: CardDifficulty;
    card_type?: CardType;
  };
}

export interface StudyTip extends CosmicObject {
  type: 'study-tips';
  metadata: {
    title?: string;
    content?: string;
    related_genre?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}