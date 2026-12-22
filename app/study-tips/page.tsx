import { getStudyTips } from '@/lib/cosmic'
import StudyTipCard from '@/components/StudyTipCard'

export const metadata = {
  title: 'Study Tips — Flashy Lit',
}

export default async function StudyTipsPage() {
  const tips = await getStudyTips()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <span className="text-4xl">🎓</span>
        <h1 className="mt-3 font-serif text-3xl font-bold text-ink">
          Study Tips
        </h1>
        <p className="mt-2 text-ink/60">
          Practical advice to help you ace the GCE O.L English Literature exam.
        </p>
      </div>

      {tips.length === 0 ? (
        <p className="text-ink/50 text-center">No study tips available yet.</p>
      ) : (
        <div className="space-y-6">
          {tips.map((tip) => (
            <StudyTipCard key={tip.id} tip={tip} />
          ))}
        </div>
      )}
    </div>
  )
}