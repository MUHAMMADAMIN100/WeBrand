import type { Rich } from '../../data/servicePages'
import { serviceLink } from '../../data/serviceLinks'
import IntentLink from '../ui/IntentLink'

/** A paragraph of a service page. Plain text, or text with links to other
 *  services where the sentence is about them. */
export default function RichText({ text }: { text: Rich }) {
  if (typeof text === 'string') return <>{text}</>
  return (
    <>
      {text.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          <IntentLink
            key={i}
            href={serviceLink(part.to).path}
            className="rounded font-semibold text-brand-600 underline decoration-brand-300 underline-offset-2 transition-colors hover:text-brand-700 hover:decoration-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            {part.text}
          </IntentLink>
        ),
      )}
    </>
  )
}
