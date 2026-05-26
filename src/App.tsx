/**
 * HANZOGUI 7.0 DEMO APP
 *
 * Demonstrates white-label configuration with hanzogui.
 * All branding comes from src/config/brand.config.ts
 */

import {
  TamaguiProvider,
  Theme,
  YStack,
  XStack,
  Text,
  Input,
  Separator,
  Tabs,
} from 'hanzogui'

import config from './theme'
import brandConfig from './config/brand.config'
import {
  PrimaryButton,
  SecondaryButton,
  OutlineButton,
  GhostButton,
} from './components/BrandedButton'
import {
  BrandedCard,
  FeatureCard,
  UserCard,
  StatCard,
} from './components/BrandedCard'

function Header() {
  return (
    <XStack
      backgroundColor="$backgroundSubtle"
      padding="$4"
      alignItems="center"
      justifyContent="space-between"
      borderBottomWidth={1}
      borderBottomColor="$border"
    >
      <XStack gap="$3" alignItems="center">
        {/* Logo would come from brandConfig.logo */}
        <Text
          fontFamily="$heading"
          fontSize="$6"
          fontWeight="700"
          color="$primary"
        >
          {brandConfig.name}
        </Text>
      </XStack>

      <XStack gap="$4" alignItems="center">
        <GhostButton>Features</GhostButton>
        <GhostButton>Docs</GhostButton>
        <GhostButton>Pricing</GhostButton>
        <PrimaryButton>Get Started</PrimaryButton>
      </XStack>
    </XStack>
  )
}

function Hero() {
  return (
    <YStack
      padding="$10"
      alignItems="center"
      gap="$6"
      backgroundColor="$background"
    >
      <YStack alignItems="center" gap="$4" maxWidth={800}>
        <Text
          fontFamily="$heading"
          fontSize="$10"
          fontWeight="700"
          color="$text"
          textAlign="center"
        >
          Welcome to{' '}
          <Text color="$primary">{brandConfig.name}</Text>
        </Text>

        <Text
          fontSize="$5"
          color="$textMuted"
          textAlign="center"
          lineHeight="$5"
        >
          {brandConfig.tagline}. Built with hanzogui 7.0 and powered by
          a single white-label configuration file.
        </Text>
      </YStack>

      <XStack gap="$4">
        <PrimaryButton size="lg">Launch App</PrimaryButton>
        <OutlineButton size="lg">View Docs</OutlineButton>
      </XStack>
    </YStack>
  )
}

function Stats() {
  return (
    <YStack padding="$8" gap="$6" backgroundColor="$backgroundSubtle">
      <Text
        fontFamily="$heading"
        fontSize="$7"
        fontWeight="600"
        color="$text"
        textAlign="center"
      >
        Platform Statistics
      </Text>

      <XStack gap="$4" justifyContent="center" flexWrap="wrap">
        <StatCard
          label="Total Volume"
          value="$2.4B"
          change="12.5%"
          positive
        />
        <StatCard
          label="Active Users"
          value="48.2K"
          change="8.3%"
          positive
        />
        <StatCard
          label="Transactions"
          value="1.2M"
          change="3.1%"
          positive
        />
        <StatCard
          label="Gas Saved"
          value="$890K"
          change="15.7%"
          positive
        />
      </XStack>
    </YStack>
  )
}

function Features() {
  return (
    <YStack padding="$8" gap="$6" backgroundColor="$background">
      <Text
        fontFamily="$heading"
        fontSize="$7"
        fontWeight="600"
        color="$text"
        textAlign="center"
      >
        Why Choose {brandConfig.name}?
      </Text>

      <XStack gap="$4" justifyContent="center" flexWrap="wrap">
        <FeatureCard
          icon="⚡"
          title="Lightning Fast"
          description="Optimized compiler generates static CSS at build time for maximum performance."
        />
        <FeatureCard
          icon="🎨"
          title="White-Label Ready"
          description="Single configuration file controls all branding - colors, fonts, logos, and more."
        />
        <FeatureCard
          icon="📱"
          title="Universal"
          description="Write once, run everywhere - web, iOS, and Android from one codebase."
        />
        <FeatureCard
          icon="🔒"
          title="Type-Safe"
          description="Full TypeScript support with autocomplete for all theme tokens and props."
        />
      </XStack>
    </YStack>
  )
}

function ComponentShowcase() {
  return (
    <YStack padding="$8" gap="$6" backgroundColor="$backgroundSubtle">
      <Text
        fontFamily="$heading"
        fontSize="$7"
        fontWeight="600"
        color="$text"
        textAlign="center"
      >
        Component Examples
      </Text>

      <Tabs defaultValue="buttons" orientation="horizontal">
        <Tabs.List
          backgroundColor="$surface"
          borderRadius="$md"
          padding="$1"
          justifyContent="center"
        >
          <Tabs.Tab value="buttons" padding="$3" borderRadius="$sm">
            <Text>Buttons</Text>
          </Tabs.Tab>
          <Tabs.Tab value="inputs" padding="$3" borderRadius="$sm">
            <Text>Inputs</Text>
          </Tabs.Tab>
          <Tabs.Tab value="cards" padding="$3" borderRadius="$sm">
            <Text>Cards</Text>
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Content value="buttons" padding="$6">
          <XStack gap="$4" flexWrap="wrap" justifyContent="center">
            <PrimaryButton>Primary</PrimaryButton>
            <SecondaryButton>Secondary</SecondaryButton>
            <OutlineButton>Outline</OutlineButton>
            <GhostButton>Ghost</GhostButton>
          </XStack>
          <Separator marginVertical="$4" />
          <XStack gap="$4" flexWrap="wrap" justifyContent="center">
            <PrimaryButton size="sm">Small</PrimaryButton>
            <PrimaryButton size="md">Medium</PrimaryButton>
            <PrimaryButton size="lg">Large</PrimaryButton>
          </XStack>
        </Tabs.Content>

        <Tabs.Content value="inputs" padding="$6">
          <YStack gap="$4" maxWidth={400} marginHorizontal="auto">
            <Input
              placeholder="Enter your email..."
              backgroundColor="$surface"
              borderColor="$border"
              color="$text"
              placeholderTextColor="$textMuted"
              padding="$3"
              borderRadius="$md"
            />
            <Input
              placeholder="Enter your password..."
              secureTextEntry
              backgroundColor="$surface"
              borderColor="$border"
              color="$text"
              placeholderTextColor="$textMuted"
              padding="$3"
              borderRadius="$md"
            />
            <PrimaryButton>Submit</PrimaryButton>
          </YStack>
        </Tabs.Content>

        <Tabs.Content value="cards" padding="$6">
          <YStack gap="$4" maxWidth={500} marginHorizontal="auto">
            <UserCard
              name="Alice Chen"
              role="Core Developer"
              onFollow={() => console.log('Follow')}
              onMessage={() => console.log('Message')}
            />
            <UserCard
              name="Bob Smith"
              role="Designer"
              onFollow={() => console.log('Follow')}
              onMessage={() => console.log('Message')}
            />
          </YStack>
        </Tabs.Content>
      </Tabs>
    </YStack>
  )
}

function Footer() {
  return (
    <YStack
      backgroundColor="$backgroundSubtle"
      padding="$6"
      borderTopWidth={1}
      borderTopColor="$border"
    >
      <XStack justifyContent="space-between" alignItems="center">
        <Text color="$textMuted" fontSize="$2">
          © 2026 {brandConfig.name}. All rights reserved.
        </Text>

        <XStack gap="$4">
          {brandConfig.social.twitter && (
            <GhostButton size="$2">Twitter</GhostButton>
          )}
          {brandConfig.social.discord && (
            <GhostButton size="$2">Discord</GhostButton>
          )}
          {brandConfig.social.github && (
            <GhostButton size="$2">GitHub</GhostButton>
          )}
        </XStack>
      </XStack>
    </YStack>
  )
}

export default function App() {
  return (
    <TamaguiProvider config={config}>
      <Theme name="dark">
        <YStack
          flex={1}
          backgroundColor="$background"
          minHeight="100vh"
        >
          <Header />
          <Hero />
          <Stats />
          <Features />
          <ComponentShowcase />
          <Footer />
        </YStack>
      </Theme>
    </TamaguiProvider>
  )
}
