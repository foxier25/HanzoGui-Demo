/**
 * BRANDED BUTTON COMPONENT
 *
 * Uses hanzogui Button with brand theme tokens.
 * Automatically inherits colors from brand.config.ts
 */

import { Button, styled } from 'hanzogui'

// Primary button - uses $primary from theme
export const PrimaryButton = styled(Button, {
  backgroundColor: '$primary',
  color: '$textInverse',
  borderRadius: '$md',
  paddingHorizontal: '$4',
  paddingVertical: '$3',
  fontWeight: '600',

  hoverStyle: {
    backgroundColor: '$primaryHover',
    scale: 1.02,
  },

  pressStyle: {
    backgroundColor: '$primaryHover',
    scale: 0.98,
  },

  variants: {
    size: {
      sm: {
        paddingHorizontal: '$3',
        paddingVertical: '$2',
        fontSize: '$2',
      },
      md: {
        paddingHorizontal: '$4',
        paddingVertical: '$3',
        fontSize: '$3',
      },
      lg: {
        paddingHorizontal: '$6',
        paddingVertical: '$4',
        fontSize: '$4',
      },
    },
  } as const,

  defaultVariants: {
    size: 'md',
  },
})

// Secondary button
export const SecondaryButton = styled(Button, {
  backgroundColor: '$secondary',
  color: '$text',
  borderRadius: '$md',
  paddingHorizontal: '$4',
  paddingVertical: '$3',
  fontWeight: '600',

  hoverStyle: {
    backgroundColor: '$secondaryHover',
  },

  pressStyle: {
    scale: 0.98,
  },
})

// Outline button
export const OutlineButton = styled(Button, {
  backgroundColor: 'transparent',
  borderWidth: 1,
  borderColor: '$primary',
  color: '$primary',
  borderRadius: '$md',
  paddingHorizontal: '$4',
  paddingVertical: '$3',
  fontWeight: '600',

  hoverStyle: {
    backgroundColor: '$primary',
    color: '$textInverse',
  },

  pressStyle: {
    scale: 0.98,
  },
})

// Ghost button
export const GhostButton = styled(Button, {
  backgroundColor: 'transparent',
  color: '$textMuted',
  borderRadius: '$md',
  paddingHorizontal: '$4',
  paddingVertical: '$3',

  hoverStyle: {
    backgroundColor: '$surface',
    color: '$text',
  },
})
