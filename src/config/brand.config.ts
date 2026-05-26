/**
 * WHITE-LABEL CONFIGURATION - Single Source of Truth
 *
 * This file controls ALL branding across the application.
 * Change values here to rebrand the entire app.
 */

export interface BrandConfig {
  name: string
  tagline: string
  logo: {
    light: string
    dark: string
    icon: string
  }
  colors: {
    primary: string
    primaryHover: string
    secondary: string
    secondaryHover: string
    accent: string
    success: string
    warning: string
    error: string
    background: string
    backgroundSubtle: string
    surface: string
    surfaceHover: string
    border: string
    text: string
    textMuted: string
    textInverse: string
  }
  fonts: {
    heading: string
    body: string
    mono: string
  }
  borderRadius: {
    sm: number
    md: number
    lg: number
    full: number
  }
  social: {
    twitter?: string
    discord?: string
    github?: string
    telegram?: string
  }
  metadata: {
    title: string
    description: string
    url: string
  }
}

// ===========================================
// ZOO BRAND CONFIGURATION
// ===========================================
export const brandConfig: BrandConfig = {
  name: 'Zoo',
  tagline: 'The Future of Digital Assets',

  logo: {
    light: '/assets/zoo-logo-light.svg',
    dark: '/assets/zoo-logo-dark.svg',
    icon: '/assets/zoo-icon.svg',
  },

  colors: {
    // Primary brand colors
    primary: '#15F195',        // Zoo green
    primaryHover: '#1FDD8E',
    secondary: '#2517FF',      // Zoo blue
    secondaryHover: '#1D84CA',
    accent: '#F3B04E',         // Zoo yellow

    // Status colors
    success: '#14F195',
    warning: '#FFD166',
    error: '#EF466F',

    // Background colors
    background: '#0D0415',
    backgroundSubtle: '#161522',
    surface: '#202231',
    surfaceHover: '#2E3348',

    // Border & text
    border: '#2E3348',
    text: '#FFFFFF',
    textMuted: '#777E91',
    textInverse: '#0D0415',
  },

  fonts: {
    heading: 'Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },

  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    full: 9999,
  },

  social: {
    twitter: 'https://twitter.com/zoolabs',
    discord: 'https://discord.gg/zoolabs',
    github: 'https://github.com/zoo-labs',
  },

  metadata: {
    title: 'Zoo - Digital Asset Platform',
    description: 'The Future of Digital Assets',
    url: 'https://zoo.ngo',
  },
}

// ===========================================
// EXAMPLE: LUX EXCHANGE BRAND (for reference)
// ===========================================
export const luxBrandConfig: BrandConfig = {
  name: 'Lux Exchange',
  tagline: 'Trade with Confidence',

  logo: {
    light: '/assets/lux-logo-light.svg',
    dark: '/assets/lux-logo-dark.svg',
    icon: '/assets/lux-icon.svg',
  },

  colors: {
    primary: '#2517FF',        // Lux blue
    primaryHover: '#1D84CA',
    secondary: '#8C4FF8',      // Lux purple
    secondaryHover: '#7B3DE0',
    accent: '#FA52A0',         // Lux pink

    success: '#40B66B',
    warning: '#DBBC19',
    error: '#FA2B39',

    background: '#0D0415',
    backgroundSubtle: '#161522',
    surface: '#1C2D49',
    surfaceHover: '#223D5E',

    border: '#2E3348',
    text: '#FFFFFF',
    textMuted: '#A6AFCA',
    textInverse: '#0D0415',
  },

  fonts: {
    heading: 'Inter, system-ui, sans-serif',
    body: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },

  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },

  social: {
    twitter: 'https://twitter.com/luxfi',
    discord: 'https://discord.gg/luxfi',
  },

  metadata: {
    title: 'Lux Exchange - Decentralized Trading',
    description: 'Trade with Confidence',
    url: 'https://lux.exchange',
  },
}

// Export active brand (change this to switch brands)
export default brandConfig
