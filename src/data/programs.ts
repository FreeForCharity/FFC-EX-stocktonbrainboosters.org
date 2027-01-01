// The charity's own programs, shown in the home page's "Ways to Give" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title,
// postOrder, and description.

import dineWithPurpose from './programs/dine-with-purpose.json'
import placeholderOne from './programs/placeholder-one.json'
import placeholderTwo from './programs/placeholder-two.json'

export type Program = {
  title: string
  postOrder: number
  description: string
}

// The charity's fundraising efforts, rendered in postOrder sequence.
export const programs: Program[] = [placeholderTwo, dineWithPurpose, placeholderOne]

/** The three most recent titled programs, ordered left to right by postOrder. */
export const configuredPrograms: Program[] = programs
  .filter((program) => typeof program.title === 'string' && program.title.trim().length > 0)
  .sort((a, b) => a.postOrder - b.postOrder)
  .slice(-3)
