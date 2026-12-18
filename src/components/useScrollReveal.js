import { useEffect } from 'react'

// Progressively reveals below-the-fold `.reveal` elements on scroll while keeping
// initial SSR HTML, crawlers, and above-the-fold hero content immediately visible.
export default function useScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!els.length) return undefined

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const revealThreshold = window.innerHeight * 0.98
    const pending = []

    els.forEach((el) => {
      if (el.closest('.hero') || el.getBoundingClientRect().top <= revealThreshold) {
        el.classList.add('is-visible')
      } else {
        el.classList.add('is-hidden')
        pending.push(el)
      }
    })

    if (!pending.length) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-hidden')
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    )

    pending.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
