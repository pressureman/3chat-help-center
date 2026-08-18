import {
  BadgeCheck,
  Blocks,
  BookOpenText,
  Box,
  BrainCircuit,
  ChartLine,
  CloudUpload,
  ContactRound,
  Globe,
  History,
  Inbox,
  ListChecks,
  Mail,
  MailX,
  MessageSquareQuote,
  PocketKnife,
  ReceiptText,
  Route,
  ScrollText,
  ShieldCheck,
  Signpost,
  SlidersHorizontal,
  SquareUserRound,
  UserRoundSearch,
  UsersRound,
  WandSparkles,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  TUTORIAL_ICON_FRAME_SIZE,
  TUTORIAL_ICON_GLYPH_SIZE,
  TUTORIAL_ICON_STROKE_WIDTH,
} from '../config/iconStandards'

const ICON_REGISTRY: Record<string, LucideIcon> = {
  'setup-assistant': WandSparkles,
  knowledge: BookOpenText,
  guidance: Route,
  'fixed-script': MessageSquareQuote,
  'ai-skill': BrainCircuit,
  'basic-config': SlidersHorizontal,
  'message-stats': ChartLine,
  'user-insight': UserRoundSearch,
  sandbox: Box,
  'test-set': ListChecks,
  deploy: CloudUpload,
  'tool-call': PocketKnife,
  'tool-log': ScrollText,
  'access-auth': ShieldCheck,
  inbox: Inbox,
  'message-history': History,
  'channel-overview': Signpost,
  'website-install': Globe,
  email: Mail,
  'ignore-email': MailX,
  contacts: ContactRound,
  'group-chat': UsersRound,
  'space-info': Blocks,
  members: SquareUserRound,
  subscription: BadgeCheck,
  billing: ReceiptText,
}

interface TutorialIconProps {
  iconKey: string | null
  className?: string
}

const FRAME_CLASS = 'flex shrink-0 items-center justify-center'
const FRAME_STYLE = {
  width: TUTORIAL_ICON_FRAME_SIZE,
  height: TUTORIAL_ICON_FRAME_SIZE,
}

export default function TutorialIcon({ iconKey, className = '' }: TutorialIconProps) {
  const Icon = iconKey ? ICON_REGISTRY[iconKey] : null

  if (!Icon) {
    if (iconKey && import.meta.env.DEV) {
      console.warn(`[TutorialIcon] Unresolved Lucide icon: "${iconKey}"`)
    }
    return (
      <div
        className={`${FRAME_CLASS} ${className}`}
        style={FRAME_STYLE}
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      className={`${FRAME_CLASS} ${className}`}
      style={FRAME_STYLE}
      aria-hidden="true"
    >
      <Icon
        size={TUTORIAL_ICON_GLYPH_SIZE}
        strokeWidth={TUTORIAL_ICON_STROKE_WIDTH}
        absoluteStrokeWidth
        className="block transition-colors duration-200"
      />
    </div>
  )
}
