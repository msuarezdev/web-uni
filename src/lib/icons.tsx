import {
  Baby,
  Calculator,
  Crown,
  FilePen,
  FileText,
  Flame,
  Handshake,
  HeartHandshake,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Shield,
  Shirt,
  Trophy,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import { forwardRef } from 'react'
import type { IconName } from '../types/club'

/**
 * lucide-react v1 eliminó los íconos de marcas. Este componente replica el glifo
 * de Instagram de lucide (mismo trazo y API) para mantener la consistencia visual.
 */
export const InstagramIcon = forwardRef<SVGSVGElement, LucideProps>(
  ({ size = 24, strokeWidth = 2, color = 'currentColor', className, ...rest }, ref) => (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={['lucide lucide-instagram', className].filter(Boolean).join(' ')}
      aria-hidden="true"
      {...rest}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
) as unknown as LucideIcon
;(InstagramIcon as { displayName?: string }).displayName = 'InstagramIcon'

export const iconMap: Record<IconName, LucideIcon> = {
  crown: Crown,
  'user-check': UserCheck,
  'file-text': FileText,
  'file-pen': FilePen,
  wallet: Wallet,
  calculator: Calculator,
  users: Users,
  'user-cog': UserCog,
  baby: Baby,
  flame: Flame,
  trophy: Trophy,
  shield: Shield,
  shirt: Shirt,
  megaphone: Megaphone,
  instagram: InstagramIcon,
  'heart-handshake': HeartHandshake,
  whatsapp: MessageCircle,
  mail: Mail,
  'map-pin': MapPin,
  'user-plus': UserPlus,
  handshake: Handshake,
}

export function getIcon(name: IconName): LucideIcon {
  return iconMap[name]
}
