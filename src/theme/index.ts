/**
 * HANZOGUI THEME SETUP
 *
 * Converts brand config into hanzogui theme tokens.
 * This bridges the white-label config with the UI framework.
 */

import { createTamagui, createTokens, createTheme } from 'hanzogui'
import brandConfig, { type BrandConfig } from '../config/brand.config'

// Convert brand config to hanzogui tokens
function createBrandTokens(brand: BrandConfig) {
  return createTokens({
    color: {
      // Brand colors
      primary: brand.colors.primary,
      primaryHover: brand.colors.primaryHover,
      secondary: brand.colors.secondary,
      secondaryHover: brand.colors.secondaryHover,
      accent: brand.colors.accent,

      // Status
      success: brand.colors.success,
      warning: brand.colors.warning,
      error: brand.colors.error,

      // Backgrounds
      background: brand.colors.background,
      backgroundSubtle: brand.colors.backgroundSubtle,
      surface: brand.colors.surface,
      surfaceHover: brand.colors.surfaceHover,

      // Text & borders
      border: brand.colors.border,
      text: brand.colors.text,
      textMuted: brand.colors.textMuted,
      textInverse: brand.colors.textInverse,

      // Common
      white: '#FFFFFF',
      black: '#000000',
      transparent: 'transparent',
    },

    space: {
      0: 0,
      1: 4,
      2: 8,
      3: 12,
      4: 16,
      5: 20,
      6: 24,
      7: 28,
      8: 32,
      9: 36,
      10: 40,
      12: 48,
      16: 64,
      20: 80,
    },

    size: {
      0: 0,
      1: 4,
      2: 8,
      3: 12,
      4: 16,
      5: 20,
      6: 24,
      8: 32,
      10: 40,
      12: 48,
      16: 64,
      20: 80,
      full: '100%',
    },

    radius: {
      0: 0,
      sm: brand.borderRadius.sm,
      md: brand.borderRadius.md,
      lg: brand.borderRadius.lg,
      full: brand.borderRadius.full,
    },

    zIndex: {
      0: 0,
      1: 100,
      2: 200,
      3: 300,
      4: 400,
      5: 500,
      modal: 1000,
      toast: 2000,
    },
  })
}

// Create tokens from brand config
const tokens = createBrandTokens(brandConfig)

// Dark theme (default for this brand)
const darkTheme = createTheme({
  background: tokens.color.background,
  backgroundHover: tokens.color.backgroundSubtle,
  backgroundPress: tokens.color.surface,
  backgroundFocus: tokens.color.surface,

  color: tokens.color.text,
  colorHover: tokens.color.text,
  colorPress: tokens.color.textMuted,
  colorFocus: tokens.color.text,

  borderColor: tokens.color.border,
  borderColorHover: tokens.color.primary,
  borderColorFocus: tokens.color.primary,
  borderColorPress: tokens.color.border,

  placeholderColor: tokens.color.textMuted,

  // Component-specific
  primary: tokens.color.primary,
  secondary: tokens.color.secondary,
  accent: tokens.color.accent,
})

// Light theme variant
const lightTheme = createTheme({
  background: '#FFFFFF',
  backgroundHover: '#F5F6FC',
  backgroundPress: '#E8ECFB',
  backgroundFocus: '#E8ECFB',

  color: tokens.color.background,
  colorHover: tokens.color.background,
  colorPress: tokens.color.textMuted,
  colorFocus: tokens.color.background,

  borderColor: '#E8ECFB',
  borderColorHover: tokens.color.primary,
  borderColorFocus: tokens.color.primary,
  borderColorPress: '#E8ECFB',

  placeholderColor: tokens.color.textMuted,

  primary: tokens.color.primary,
  secondary: tokens.color.secondary,
  accent: tokens.color.accent,
})

// Create the hanzogui config
export const config = createTamagui({
  tokens,
  themes: {
    dark: darkTheme,
    light: lightTheme,
  },
  defaultTheme: 'dark',

  fonts: {
    heading: {
      family: brandConfig.fonts.heading,
      size: {
        1: 12,
        2: 14,
        3: 16,
        4: 18,
        5: 20,
        6: 24,
        7: 28,
        8: 32,
        9: 40,
        10: 48,
      },
      weight: {
        4: '400',
        5: '500',
        6: '600',
        7: '700',
      },
      lineHeight: {
        1: 16,
        2: 20,
        3: 24,
        4: 28,
        5: 32,
        6: 36,
        7: 40,
        8: 48,
        9: 56,
        10: 64,
      },
    },
    body: {
      family: brandConfig.fonts.body,
      size: {
        1: 12,
        2: 14,
        3: 16,
        4: 18,
        5: 20,
      },
      weight: {
        4: '400',
        5: '500',
        6: '600',
      },
      lineHeight: {
        1: 18,
        2: 22,
        3: 26,
        4: 30,
        5: 34,
      },
    },
    mono: {
      family: brandConfig.fonts.mono,
      size: {
        1: 12,
        2: 14,
        3: 16,
      },
      weight: {
        4: '400',
        5: '500',
      },
      lineHeight: {
        1: 18,
        2: 22,
        3: 26,
      },
    },
  },

  media: {
    xs: { maxWidth: 660 },
    sm: { maxWidth: 800 },
    md: { maxWidth: 1020 },
    lg: { maxWidth: 1280 },
    xl: { maxWidth: 1420 },
    xxl: { maxWidth: 1600 },
    gtXs: { minWidth: 660 + 1 },
    gtSm: { minWidth: 800 + 1 },
    gtMd: { minWidth: 1020 + 1 },
    gtLg: { minWidth: 1280 + 1 },
    short: { maxHeight: 820 },
    tall: { minHeight: 820 },
    hoverNone: { hover: 'none' },
    pointerCoarse: { pointer: 'coarse' },
  },
})

// TypeScript types
export type AppConfig = typeof config
declare module 'hanzogui' {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default config
