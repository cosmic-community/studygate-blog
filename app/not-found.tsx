import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <span className="text-5xl">📭</span>
      <h1 className="mt-4 font-serif text-3xl font-bold text-ink">
        Page Not Found
      </h1>
      <p className="mt-2 text-ink/60">
        The page or deck you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 bg-accent text-white font-semibold px-6 py-3 rounded-full hover:bg-accent-dark transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}