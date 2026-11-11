// Valeurs dérivées d'une lecture visuelle du logo : à confirmer avec le fichier source.
export const colors = {
  primary: {
    50: '#FFF4EA', 100: '#FFE6D0', 200: '#FFCBA0', 300: '#FFA865', 400: '#FD8A36',
    500: '#FA7410', 600: '#DE5E06', 700: '#B84808', 800: '#933A0E', 900: '#77320F',
  },
  neutral: {
    0: '#FFFFFF', 50: '#FBF5E8', 100: '#F4ECDB', 200: '#E8DEC9', 300: '#D3C7AE',
    400: '#A89C85', 500: '#7D725E', 600: '#5C5343', 700: '#403930', 800: '#2B2620', 900: '#1C1814',
  },
  success: { base: '#2E8B57', soft: '#E4F4EA' },
  warning: { base: '#C98A00', soft: '#FFF3D6' },
  danger:  { base: '#D64545', soft: '#FDE8E8' },
  info:    { base: '#2F6FB3', soft: '#E3EEF9' },
} as const

// Rôles sémantiques : les composants utilisent ceux-ci, jamais les échelles brutes.
export const semantic = {
  canvas: colors.neutral[50],
  surface: colors.neutral[0],
  surfaceMuted: colors.neutral[100],
  ink: colors.neutral[900],
  inkSoft: colors.neutral[600],
  inkMuted: colors.neutral[500],
  border: colors.neutral[200],
  accent: colors.primary[500],
  accentPressed: colors.primary[600],
  accentSoft: colors.primary[50],
  onAccent: colors.neutral[900], // contraste sûr sur l'orange ; blanc seulement en gras 18px+
} as const