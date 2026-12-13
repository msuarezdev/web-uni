import { UserPlus } from 'lucide-react'
import { clubData } from '../data/clubData'

export default function FloatingSocioButton() {
  const { floatingButton } = clubData

  return (
    <a
      href={floatingButton.href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-club-red px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-club-white shadow-lg shadow-club-red/40 transition-transform duration-200 hover:scale-105 hover:bg-club-red-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-club-white focus-visible:ring-offset-2 focus-visible:ring-offset-club-bg sm:text-base"
    >
      <UserPlus size={20} />
      {floatingButton.label}
    </a>
  )
}
