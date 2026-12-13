interface SectionTitleProps {
  eyebrow: string
  titulo: string
  bajada?: string
  align?: 'left' | 'center'
}

export default function SectionTitle({ eyebrow, titulo, bajada, align = 'center' }: SectionTitleProps) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment}`}>
      <span className="flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-club-red">
        <span className="h-px w-8 bg-club-red" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="text-4xl font-bold leading-none sm:text-5xl md:text-6xl">{titulo}</h2>
      {bajada && <p className="text-base leading-relaxed md:text-lg">{bajada}</p>}
    </div>
  )
}
