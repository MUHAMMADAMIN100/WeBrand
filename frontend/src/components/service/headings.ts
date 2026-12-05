// Heading sizes for the service pages and the home page's agency block.
//
// Their headings carry the long words people search with — «Таргетированная»,
// «таргетированной», «Маркетинговое» — and at black weight Unbounded sets those
// at ~11em with no place to break. The site's display sizes bottom out at
// 1.9–2rem, which is wider than a 320–375px screen for such a word, so below
// `sm` these scale with the screen instead (24px at 320, ~28px at 375) and from
// `sm` up they are the site's own sizes again. Plain class strings, not `cn()`:
// RevealText passes its className through untouched.

/** A section heading: the site's `display-lg` from `sm` up. */
export const SECTION_H2 =
  'font-display font-black leading-[1.02] tracking-[-0.035em] text-[clamp(1.5rem,7.4vw,1.9rem)] sm:text-display-lg'

/** A service page's h1: the site's `display-xl` scale from `sm` up, a little
 *  larger at the top end. */
export const SERVICE_H1 =
  'font-display font-black leading-[1.02] tracking-[-0.04em] text-[clamp(1.5rem,7.4vw,2rem)] sm:text-[clamp(2rem,6.4vw,5.5rem)]'
