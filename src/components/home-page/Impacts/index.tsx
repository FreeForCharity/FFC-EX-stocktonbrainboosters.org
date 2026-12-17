import React from 'react'
import { impacts } from '@/data/impacts'
import { impactsSectionVisible } from '@/lib/section-visibility'

const formatImpactDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

const Impacts = () => {
  if (!impactsSectionVisible()) return null

  const recentImpacts = impacts.slice(0, 3)

  return (
    <section id="impacts" aria-labelledby="impacts-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h2
          id="impacts-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Our Impact
        </h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <aside aria-labelledby="impact-archive-heading">
            <h3
              id="impact-archive-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              All Updates
            </h3>
            <ol className="space-y-5">
              {impacts.map((impact) => (
                <li
                  key={`${impact.date}-${impact.title}`}
                  className="border-b border-gray-200 pb-4"
                >
                  <time
                    dateTime={impact.date}
                    className="mb-1 block text-sm text-gray-600 lato-font"
                  >
                    {formatImpactDate(impact.date)}
                  </time>
                  <h4 className="text-base font-semibold leading-snug lato-font">{impact.title}</h4>
                </li>
              ))}
            </ol>
          </aside>

          <div aria-labelledby="recent-impacts-heading">
            <h3
              id="recent-impacts-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              Recent Updates
            </h3>
            <div className="space-y-6">
              {recentImpacts.map((impact) => (
                <article
                  key={`${impact.date}-${impact.title}`}
                  className="rounded-lg border border-[#D20B39]/30 bg-white p-6 shadow-sm sm:p-8"
                >
                  <header className="mb-4">
                    <time
                      dateTime={impact.date}
                      className="mb-2 block text-sm text-gray-600 lato-font"
                    >
                      {formatImpactDate(impact.date)}
                    </time>
                    <h4 className="text-[1.375rem] font-bold leading-snug lato-font">
                      {impact.title}
                    </h4>
                  </header>
                  <p className="whitespace-pre-line text-[1.0625rem] leading-[150%] lato-font">
                    {impact.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[80px] w-[95%] border border-primary"></div>
    </section>
  )
}

export default Impacts
