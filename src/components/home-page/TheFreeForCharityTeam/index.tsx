import React from 'react'
import TeamMemberCard from '@/components/ui/TeamMemberCard'
import PendingNote from '@/components/ui/PendingNote'
import { configuredTeam } from '@/data/team'
import { teamSectionVisible } from '@/lib/section-visibility'
import { siteConfig } from '@/lib/site.config'

// Team members are sourced from src/data/team/*.json (aggregated in
// src/data/team.ts). To change the team, edit those JSON files — no need to
// touch this component. Each card renders an initials monogram (no photos) and
// links to the member's LinkedIn when one is provided. Cards share a centered,
// compact row on large screens and wrap on narrower screens.
/**
 * The section heading, "The <name> Team". A name that already starts with the
 * article keeps its own ("The Brain Injury Research Foundation Team", not
 * "The The Brain Injury ... Team"). Case-insensitive, and only the whole word:
 * "Theatre Guild" still becomes "The Theatre Guild Team".
 */
export function teamHeading(name: string): string {
  const trimmed = name.trim()
  return /^the\s/i.test(trimmed) ? `${trimmed} Team` : `The ${trimmed} Team`
}

const index = () => {
  // Self-hide when no member is configured. `team` is a fixed list of JSON
  // imports, so a fork that blanks those files (rather than removing entries)
  // leaves team.length non-zero; configuredTeam keeps only members with a
  // populated name, so the section renders nothing instead of empty cards.
  // A pending team (siteConfig.pending includes 'team') renders the heading and
  // a visible "awaiting information" placeholder instead — see PendingField.
  if (!teamSectionVisible()) return null

  return (
    <div id="team" className="py-[50px]">
      <h2 className="font-[400] text-[2.5rem] lg:text-[3rem]  tracking-[0] text-center mx-auto mb-[50px] faustina-font">
        {teamHeading(siteConfig.name)}
      </h2>

      {configuredTeam.length === 0 && (
        <PendingNote className="text-center text-[1.25rem] text-gray-700 lato-font" />
      )}
      <div className="mx-auto w-[90%] py-[40px]">
        {/* Flex-wrap rather than a grid so a partial last row (e.g. a 5th
            member) is centered instead of sitting alone at the left. Widths
            keep the 1 / 2 / 4-across layout of the earlier grid. */}
        <div className="mx-auto mb-[50px] flex w-full max-w-[1100px] flex-wrap items-stretch justify-center gap-x-4 gap-y-10">
          {configuredTeam.map((member) => (
            <div
              key={member.name}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <TeamMemberCard
                name={member.name}
                role={member.role}
                linkedinUrl={member.linkedinUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default index
