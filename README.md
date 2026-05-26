# hanzogui 7.0 Demo

Example project demonstrating **hanzogui 7.0** with **white-label configuration**.

## Project Structure

```
hanzogui-demo/
├── src/
│   ├── config/
│   │   └── brand.config.ts    # ⭐ WHITE-LABEL CONFIG (Single Source of Truth)
│   ├── theme/
│   │   └── index.ts           # Converts brand config → hanzogui theme
│   ├── components/
│   │   ├── BrandedButton.tsx  # Button variants using theme tokens
│   │   └── BrandedCard.tsx    # Card components using theme tokens
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── styles.css             # Minimal global styles
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Key Concepts

### 1. Single Source of Truth (`brand.config.ts`)

All branding is defined in ONE file:

```typescript
export const brandConfig: BrandConfig = {
  name: 'Zoo',
  colors: {
    primary: '#15F195',      // Change this → entire app updates
    secondary: '#2517FF',
    // ...
  },
  fonts: { ... },
  borderRadius: { ... },
  logo: { ... },
}
```

### 2. Theme Bridge (`theme/index.ts`)

Converts brand config into hanzogui tokens:

```typescript
const tokens = createTokens({
  color: {
    primary: brand.colors.primary,  // From brand config
    // ...
  }
})
```

### 3. Themed Components

Components use `$token` syntax to access theme values:

```tsx
const PrimaryButton = styled(Button, {
  backgroundColor: '$primary',      // Auto-updates from brand config
  color: '$textInverse',
})
```

## To Switch Brands

1. Edit `src/config/brand.config.ts`
2. Change the exported config (e.g., switch from `brandConfig` to `luxBrandConfig`)
3. Entire app rebrands automatically

## Running the Demo

```bash
cd examples/hanzogui-demo
pnpm install
pnpm dev
```

## Why This Architecture?

| Problem | Solution |
|---------|----------|
| Colors scattered across files | All in `brand.config.ts` |
| Hard to rebrand for clients | Change one file |
| Inconsistent styling | Theme tokens enforce consistency |
| Web + Native support | hanzogui handles both |
