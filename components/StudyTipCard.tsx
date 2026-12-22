import { StudyTip } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface StudyTipCardProps {
  tip: StudyTip
}

export default function StudyTipCard({ tip }: StudyTipCardProps) {
  const content = getMetafieldValue(tip.metadata?.content)
  const relatedGenre = getMetafieldValue(tip.metadata?.related_genre)
  const title = getMetafieldValue(tip.metadata?.title) || tip.title

  return (
    <div className="bg-white rounded-2xl shadow-card border border-ink/5 p-6">
      <div className="flex items-start gap-3">
        <span className="text-2xl">🎓</span>
        <div className="flex-1">
          <h3 className="font-serif text-lg font-semibold text-ink">{title}</h3>
          {relatedGenre && (
            <span className="inline-block mt-1 mb-3 bg-accent/10 text-accent-dark text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {relatedGenre}
            </span>
          )}
          {content && (
            <div
              className="prose prose-sm max-w-none text-ink/70 prose-headings:text-ink prose-a:text-accent-dark"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>
      </div>
    </div>
  )
}