import type { Story } from '@/juice/lookbook/Lookbook'
import {
  AvatarGroup, Badge, Bolt, Button, Progress, CollectorCard, FeatureCard, FeatureGrid, Headline, IconButton, Input, Photo, PricingCard, Stat, TextLink, Toast, Toggle,
} from './components'

export const stories: Story[] = [
  { group: 'Actions', name: 'Button / Primary', render: () => <Button>Book now →</Button>, code: '<Button>Book now →</Button>' },
  { group: 'Actions', name: 'Button / Secondary', render: () => <Button variant="secondary">View demo</Button>, code: '<Button variant="secondary">View demo</Button>' },
  { group: 'Actions', name: 'Icon button', render: () => <IconButton />, code: '<IconButton />' },
  { group: 'Actions', name: 'Toggle', render: () => <Toggle label="Email reminders" />, code: '<Toggle label="Email reminders" />' },
  { group: 'Cards', name: 'Feature card', render: () => <FeatureCard />, code: '<FeatureCard />', block: true },
  { group: 'Cards', name: 'Pricing card', render: () => <PricingCard />, code: '<PricingCard />', block: true },
  { group: 'Cards', name: 'Collector card', render: () => <CollectorCard />, code: '<CollectorCard />' },
  { group: 'Cards', name: 'Stat', render: () => <Stat />, code: '<Stat />' },
  { group: 'Content', name: 'Headline', render: () => <Headline />, code: '<Headline />' },
  { group: 'Content', name: 'Text link', render: () => <TextLink />, code: '<TextLink />' },
  { group: 'Content', name: 'Photo', render: () => <Photo />, code: '<Photo />' },
  { group: 'Content', name: 'Feature grid', render: () => <FeatureGrid />, code: '<FeatureGrid />' },
  { group: 'Content', name: 'Badge', render: () => <Badge>New</Badge>, code: '<Badge>New</Badge>' },
  { group: 'Content', name: 'Avatar group', render: () => <AvatarGroup />, code: '<AvatarGroup />' },
  { group: 'Graphics', name: 'Lightning (SVG)', render: () => <Bolt />, code: '<Bolt />' },
  { group: 'Feedback', name: 'Progress bar', render: () => <Progress />, code: '<Progress />' },
  { group: 'Feedback', name: 'Toast', render: () => <Toast />, code: '<Toast />' },
  { group: 'Forms', name: 'Input', render: () => <Input />, code: '<Input />' },
]
