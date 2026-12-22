import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-parchment shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">📚</span>
          <span className="font-serif text-xl font-semibold tracking-tight group-hover:text-gold transition-colors">
            Flashy Lit
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <Link href="/decks" className="hover:text-gold transition-colors">
            Decks
          </Link>
          <Link href="/flashcards" className="hover:text-gold transition-colors">
            All Cards
          </Link>
          <Link href="/study-tips" className="hover:text-gold transition-colors">
            Study Tips
          </Link>
        </nav>
      </div>
    </header>
  )
}