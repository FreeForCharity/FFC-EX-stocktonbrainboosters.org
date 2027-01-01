import React from 'react'
import { configuredPrograms } from '@/data/programs'
import { charityProgramsSectionVisible } from '@/lib/section-visibility'
import { siteConfig } from '@/lib/site.config'

// The charity's own programs (src/data/programs.ts). Hidden when the list is
// empty, so a site never shows an empty heading, and on the supporting
// organization's own site, which has its own #programs block.
const CharityPrograms = () => {
  if (!charityProgramsSectionVisible()) return null
  return (
    <section id="programs" aria-labelledby="charity-programs-heading" className="py-[52px]">
      <div className="w-[90%] mx-auto max-w-[1280px]">
        <h2
          id="charity-programs-heading"
          className="font-[400] text-[2.5rem] lg:text-[3rem] leading-[100%] tracking-[0] text-center mb-[50px] faustina-font"
        >
          Ways to Give
        </h2>
        <div className="mb-8 flex justify-start">
          <a
            href={siteConfig.donationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-[27px] bg-primary px-[32px] py-[18px] text-[1.25rem] font-[400] text-white lato-font"
          >
            Donate
          </a>
        </div>
        <ul className="grid gap-8 md:grid-cols-3">
          {configuredPrograms.map((program) => (
            <li
              key={program.title}
              className="rounded-lg border border-[#D20B39]/30 bg-white p-8 shadow-sm"
            >
              <h3 className="mb-4 text-[1.625rem] font-[600] leading-[120%] lato-font">
                {program.title}
              </h3>
              <p className="text-[1.125rem] leading-[150%] lato-font">{program.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid md:grid-cols-3">
          <div className="flex justify-end md:col-start-3">
            <a
              href={siteConfig.donationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-[27px] bg-primary px-[32px] py-[18px] text-[1.25rem] font-[400] text-white lato-font"
            >
              Donate
            </a>
          </div>
        </div>
      </div>
      <div className="w-[95%] mt-[80px] mx-auto border border-[#D20B39]"></div>
    </section>
  )
}

export default CharityPrograms
