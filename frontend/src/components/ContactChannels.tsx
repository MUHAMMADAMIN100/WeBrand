'use client'

import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone, Send, type LucideIcon } from 'lucide-react'
import { contacts } from '../data/content'
import { openTelegram } from '../lib/telegram'

type Channel = { Icon: LucideIcon; label: string; value: string; href: string; external?: boolean }

const CHANNELS: Channel[] = [
  { Icon: Phone, label: 'Телефон', value: contacts.phone, href: `tel:${contacts.phoneRaw}` },
  { Icon: MessageCircle, label: 'WhatsApp', value: 'Написать в WhatsApp', href: contacts.socials.whatsapp, external: true },
  { Icon: Send, label: 'Telegram', value: '@Webrandushanbe', href: contacts.socials.telegram, external: true },
  { Icon: Mail, label: 'Email', value: contacts.email, href: `mailto:${contacts.email}` },
  { Icon: Instagram, label: 'Instagram', value: '@webrand.tj', href: contacts.socials.instagram, external: true },
]

/** Every way to reach the agency, one row each. A client component only for the
 *  Telegram link, which has to try the app first (lib/telegram.ts). */
export default function ContactChannels() {
  return (
    <ul className="border-t border-ink-200">
      {CHANNELS.map(({ Icon, label, value, href, external }) => (
        <li key={label} className="border-b border-ink-200">
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            // A no-op for anything that is not a t.me link.
            onClick={openTelegram}
            className="group flex items-center gap-4 rounded-xl px-2 py-5 transition-colors duration-300 ease-expo hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 lg:gap-6 lg:px-4"
          >
            <Icon className="h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-ink-600">{label}</span>
              <span className="mt-0.5 block font-display text-lg font-bold tracking-tight text-ink-950 [overflow-wrap:anywhere] lg:text-xl">
                {value}
              </span>
            </span>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-ink-950 opacity-50 transition-[transform,opacity] duration-300 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}
