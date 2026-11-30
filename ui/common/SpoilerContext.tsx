'use client'

import { createContext } from 'react'

// True when rendered inside the Spoilers section of a ResourcePage
export const SpoilerContext = createContext(false)

// Optional easter egg for those who open dev tools on a spoiler page
// Set NEXT_PUBLIC_SPOILER_MESSAGE at build time to enable it; leave it unset
// and nothing is rendered or logged. Kept out of the repo on purpose, since
// the source is public
export const easterEggMessage = process.env.NEXT_PUBLIC_SPOILER_MESSAGE || null

// Renders the message as a HTML comment, which the Elements panel shows in
// green right where someone inspecting the solution will be looking.
export function SpoilerNote() {
  if (!easterEggMessage) return null
  const safe = easterEggMessage.replace(/-{2,}/g, '-').replace(/>/g, '')
  return (
    <span
      hidden
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: `<!-- ${safe} -->` }}
    />
  )
}
