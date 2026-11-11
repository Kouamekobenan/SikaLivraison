export const fontFamily = {
  sans: 'var(--font-sans), ui-rounded, system-ui, -apple-system, "Segoe UI", sans-serif',
} as const

export const fontSize = {
  xs: 'clamp(0.75rem, 0.74rem + 0.05vw, 0.8125rem)',
  sm: 'clamp(0.875rem, 0.86rem + 0.08vw, 0.9375rem)',
  base: 'clamp(1rem, 0.98rem + 0.1vw, 1.0625rem)',
  lg: 'clamp(1.125rem, 1.08rem + 0.2vw, 1.25rem)',
  xl: 'clamp(1.375rem, 1.28rem + 0.45vw, 1.625rem)',
  '2xl': 'clamp(1.75rem, 1.55rem + 0.9vw, 2.25rem)',
  '3xl': 'clamp(2.25rem, 1.9rem + 1.6vw, 3.25rem)',
} as const

export const fontWeight = { regular: 400, medium: 600, bold: 700, black: 800 } as const
export const lineHeight = { tight: 1.15, snug: 1.3, normal: 1.5 } as const
export const letterSpacing = { tight: '-0.02em', normal: '0', wide: '0.04em' } as const

export const textStyles = {
  display: { size: fontSize['3xl'], weight: fontWeight.black, leading: lineHeight.tight, tracking: letterSpacing.tight },
  h1: { size: fontSize['2xl'], weight: fontWeight.bold, leading: lineHeight.tight, tracking: letterSpacing.tight },
  h2: { size: fontSize.xl, weight: fontWeight.bold, leading: lineHeight.snug, tracking: letterSpacing.tight },
  h3: { size: fontSize.lg, weight: fontWeight.medium, leading: lineHeight.snug, tracking: letterSpacing.normal },
  body: { size: fontSize.base, weight: fontWeight.regular, leading: lineHeight.normal, tracking: letterSpacing.normal },
  small: { size: fontSize.sm, weight: fontWeight.regular, leading: lineHeight.normal, tracking: letterSpacing.normal },
  caption: { size: fontSize.xs, weight: fontWeight.medium, leading: lineHeight.normal, tracking: letterSpacing.wide },
} as const