export default function Footer() {
  return (
    <footer className="bg-ink text-parchment/70 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-center text-sm">
        <p className="font-serif text-base text-parchment mb-1">
          Flashy Lit 📚
        </p>
        <p>
          Master GCE O.L English Literature, one card at a time. &copy;{' '}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}