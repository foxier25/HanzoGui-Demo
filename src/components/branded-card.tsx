/**
 * BRANDED CARD COMPONENT
 *
 * Card with brand styling from white-label config.
 */

import { Card, XStack, YStack, Text, Avatar, styled } from 'hanzogui'
import { PrimaryButton, OutlineButton } from './branded-button'

// Base card with brand styling
export const BrandedCard = styled(Card, {
  backgroundColor: '$surface',
  borderRadius: '$lg',
  borderWidth: 1,
  borderColor: '$border',
  padding: '$4',
  overflow: 'hidden',

  hoverStyle: {
    borderColor: '$primary',
    backgroundColor: '$surfaceHover',
  },

  variants: {
    elevated: {
      true: {
        shadowColor: '$primary',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
    },
  } as const,
})

// Feature card with icon/title/description
interface FeatureCardProps {
  icon: string
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <BrandedCard elevated>
      <YStack gap="$3">
        <Text fontSize="$8">{icon}</Text>
        <Text
          fontFamily="$heading"
          fontSize="$5"
          fontWeight="600"
          color="$text"
        >
          {title}
        </Text>
        <Text fontSize="$3" color="$textMuted" lineHeight="$3">
          {description}
        </Text>
      </YStack>
    </BrandedCard>
  )
}

// User card with avatar and actions
interface UserCardProps {
  name: string
  role: string
  avatarUrl?: string
  onFollow?: () => void
  onMessage?: () => void
}

export function UserCard({
  name,
  role,
  avatarUrl,
  onFollow,
  onMessage,
}: UserCardProps) {
  return (
    <BrandedCard>
      <XStack gap="$4" alignItems="center">
        <Avatar circular size="$6">
          {avatarUrl ? (
            <Avatar.Image src={avatarUrl} />
          ) : (
            <Avatar.Fallback backgroundColor="$primary">
              <Text color="$textInverse" fontWeight="600">
                {name.charAt(0)}
              </Text>
            </Avatar.Fallback>
          )}
        </Avatar>

        <YStack flex={1}>
          <Text fontWeight="600" color="$text">
            {name}
          </Text>
          <Text fontSize="$2" color="$textMuted">
            {role}
          </Text>
        </YStack>

        <XStack gap="$2">
          <OutlineButton size="$2" onPress={onFollow}>
            Follow
          </OutlineButton>
          <PrimaryButton size="$2" onPress={onMessage}>
            Message
          </PrimaryButton>
        </XStack>
      </XStack>
    </BrandedCard>
  )
}

// Stats card
interface StatCardProps {
  label: string
  value: string
  change?: string
  positive?: boolean
}

export function StatCard({ label, value, change, positive }: StatCardProps) {
  return (
    <BrandedCard>
      <YStack gap="$2">
        <Text fontSize="$2" color="$textMuted" textTransform="uppercase">
          {label}
        </Text>
        <Text
          fontFamily="$heading"
          fontSize="$8"
          fontWeight="700"
          color="$text"
        >
          {value}
        </Text>
        {change && (
          <Text
            fontSize="$2"
            color={positive ? '$success' : '$error'}
            fontWeight="500"
          >
            {positive ? '↑' : '↓'} {change}
          </Text>
        )}
      </YStack>
    </BrandedCard>
  )
}
