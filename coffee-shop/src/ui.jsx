import { useEffect, useRef, useState } from 'react'
import { Utensils } from 'lucide-react'

export function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)
  if (bad) return (
    <div role="img" aria-label={alt} className={`flex items-center justify-center bg-stone text-roast/50 ${className}`}>
      <Utensils size={30} strokeWidth={1.25} />
    </div>)
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

export function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return el?.classList.add('in')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200'
const variants = {
  solid: 'bg-roast text-bone hover:bg-ink',
  ghost: 'border border-ink/25 text-ink hover:bg-ink hover:text-bone',
  light: 'bg-bone text-ink hover:bg-stone',
}
export function Btn({ href, variant = 'solid', className = '', children, ...p }) {
  return <a href={href} className={`${base} ${variants[variant]} ${className}`} {...p}>{children}</a>
}

export const Wrap = ({ children, className = '' }) => <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
