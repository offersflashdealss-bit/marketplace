/**
 * MARKETPLACE DESIGN SYSTEM
 * Professional design tokens for consistent spacing, typography, and styling
 * Last Updated: October 2025
 */

// =============================================================================
// SPACING SYSTEM - Based on 8px grid
// =============================================================================
export const SPACING = {
  // Base unit: 8px
  px: '1px',
  0: '0',
  0.5: '0.125rem', // 2px
  1: '0.25rem', // 4px
  1.5: '0.375rem', // 6px
  2: '0.5rem', // 8px
  2.5: '0.625rem', // 10px
  3: '0.75rem', // 12px
  3.5: '0.875rem', // 14px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  7: '1.75rem', // 28px
  8: '2rem', // 32px
  9: '2.25rem', // 36px
  10: '2.5rem', // 40px
  11: '2.75rem', // 44px
  12: '3rem', // 48px
  14: '3.5rem', // 56px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  28: '7rem', // 112px
  32: '8rem', // 128px
} as const

// Semantic spacing for components
export const COMPONENT_SPACING = {
  // Section spacing
  sectionSmall: SPACING[8], // 32px
  sectionMedium: SPACING[12], // 48px
  sectionLarge: SPACING[16], // 64px
  sectionXLarge: SPACING[20], // 80px

  // Container spacing
  containerPaddingMobile: SPACING[4], // 16px
  containerPaddingTablet: SPACING[6], // 24px
  containerPaddingDesktop: SPACING[8], // 32px

  // Card spacing
  cardPaddingSmall: SPACING[4], // 16px
  cardPaddingMedium: SPACING[6], // 24px
  cardPaddingLarge: SPACING[8], // 32px

  // Element spacing
  elementGapSmall: SPACING[2], // 8px
  elementGapMedium: SPACING[4], // 16px
  elementGapLarge: SPACING[6], // 24px
} as const

// =============================================================================
// TYPOGRAPHY SYSTEM - Professional type scale
// =============================================================================
export const TYPOGRAPHY = {
  // Font families
  fontFamily: {
    luxury: 'Playfair Display, Georgia, serif',
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"SF Mono", Monaco, "Cascadia Code", monospace',
  },

  // Font sizes - Type scale (1.250 - Major Third)
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
    '6xl': '3.75rem', // 60px
    '7xl': '4.5rem', // 72px
  },

  // Font weights
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // Line heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },

  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
    luxury: '0.15em', // For luxury uppercase text
    premium: '0.2em', // For premium all-caps
  },
} as const

// Text style presets for consistency
export const TEXT_STYLES = {
  // Headings
  h1: {
    fontSize: TYPOGRAPHY.fontSize['5xl'],
    fontWeight: TYPOGRAPHY.fontWeight.light,
    lineHeight: TYPOGRAPHY.lineHeight.tight,
    fontFamily: TYPOGRAPHY.fontFamily.luxury,
  },
  h2: {
    fontSize: TYPOGRAPHY.fontSize['4xl'],
    fontWeight: TYPOGRAPHY.fontWeight.light,
    lineHeight: TYPOGRAPHY.lineHeight.tight,
    fontFamily: TYPOGRAPHY.fontFamily.luxury,
  },
  h3: {
    fontSize: TYPOGRAPHY.fontSize['3xl'],
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.lineHeight.snug,
    fontFamily: TYPOGRAPHY.fontFamily.luxury,
  },
  h4: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: TYPOGRAPHY.lineHeight.snug,
  },
  h5: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    lineHeight: TYPOGRAPHY.lineHeight.normal,
  },
  h6: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    lineHeight: TYPOGRAPHY.lineHeight.normal,
  },

  // Body text
  bodyLarge: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.lineHeight.relaxed,
  },
  body: {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.lineHeight.normal,
  },
  bodySmall: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.lineHeight.normal,
  },

  // Labels and captions
  label: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: TYPOGRAPHY.lineHeight.tight,
    letterSpacing: TYPOGRAPHY.letterSpacing.wide,
  },
  labelUppercase: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.semibold,
    lineHeight: TYPOGRAPHY.lineHeight.tight,
    letterSpacing: TYPOGRAPHY.letterSpacing.premium,
    textTransform: 'uppercase' as const,
  },
  caption: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    lineHeight: TYPOGRAPHY.lineHeight.normal,
  },

  // Luxury specific
  luxuryBrand: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.medium,
    lineHeight: TYPOGRAPHY.lineHeight.tight,
    letterSpacing: TYPOGRAPHY.letterSpacing.premium,
    textTransform: 'uppercase' as const,
  },
  luxuryPrice: {
    fontSize: TYPOGRAPHY.fontSize['5xl'],
    fontWeight: TYPOGRAPHY.fontWeight.light,
    lineHeight: TYPOGRAPHY.lineHeight.none,
    fontFamily: TYPOGRAPHY.fontFamily.luxury,
  },
} as const

// =============================================================================
// COLOR SYSTEM - Professional palette
// =============================================================================
export const COLORS = {
  // Primary - Slate (neutral, professional)
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  // Luxury gold accent
  gold: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },

  // Success - Emerald
  success: {
    50: '#ecfdf5',
    100: '#d1fae5',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
  },

  // Error - Rose
  error: {
    50: '#fff1f2',
    100: '#ffe4e6',
    500: '#f43f5e',
    600: '#e11d48',
    700: '#be123c',
  },

  // Warning - Amber
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
  },
} as const

// =============================================================================
// BORDER RADIUS - Consistent corner rounding
// =============================================================================
export const RADIUS = {
  none: '0',
  sm: '0.25rem', // 4px
  base: '0.5rem', // 8px
  md: '0.75rem', // 12px
  lg: '1rem', // 16px
  xl: '1.5rem', // 24px
  '2xl': '2rem', // 32px
  '3xl': '3rem', // 48px
  full: '9999px',
} as const

// =============================================================================
// SHADOWS - Professional depth system
// =============================================================================
export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  none: 'none',
} as const

// =============================================================================
// BREAKPOINTS - Responsive design
// =============================================================================
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

// =============================================================================
// TRANSITIONS - Smooth animations
// =============================================================================
export const TRANSITIONS = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slower: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const

// =============================================================================
// Z-INDEX SYSTEM - Proper layering
// =============================================================================
export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
} as const

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get consistent spacing value
 */
export const getSpacing = (size: keyof typeof SPACING): string => {
  return SPACING[size]
}

/**
 * Build className string from text style preset
 */
export const getTextStyle = (style: keyof typeof TEXT_STYLES): string => {
  const preset = TEXT_STYLES[style]
  return Object.entries(preset)
    .map(([key, value]) => `${key}: ${value}`)
    .join('; ')
}
