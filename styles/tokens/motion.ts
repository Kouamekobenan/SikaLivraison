// Un seul easing pour toute l'application. Animer uniquement transform et opacity.
export const easing = {
  standard: [0.22, 1, 0.36, 1] as const,
  css: 'cubic-bezier(0.22, 1, 0.36, 1)',
} as const

export const duration = { instant: 0.12, fast: 0.2, base: 0.3, slow: 0.45 } as const // secondes

export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.standard } },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: duration.fast, ease: easing.standard } },
  },
  stagger: { visible: { transition: { staggerChildren: 0.06 } } },
} as const