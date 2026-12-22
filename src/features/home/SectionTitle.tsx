type SectionTitleProps = {
  id?: string
  /** Start of the word, in white. */
  children: string
  /** Rest of the title, in red. Include a leading space to start a new word. */
  accent: string
  className?: string
}

export function SectionTitle({ id, children, accent, className = '' }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={`mb-3 font-display text-3xl leading-none font-black uppercase italic ${className}`}
    >
      {children}
      <span className="text-glow">{accent}</span>
    </h2>
  )
}
