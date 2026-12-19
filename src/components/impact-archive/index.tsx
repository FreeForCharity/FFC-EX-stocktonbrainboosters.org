import React from 'react'
import { impacts, type Impact } from '@/data/impacts'
import ImpactCard from '@/components/impacts/ImpactCard'

const groupImpactsByMonth = (items: Impact[]) => {
  const groupedImpacts = new Map<string, Impact[]>()

  items.forEach((impact) => {
    const month = impact.date.slice(0, 7)
    const monthImpacts = groupedImpacts.get(month) ?? []
    monthImpacts.push(impact)
    groupedImpacts.set(month, monthImpacts)
  })

  return Array.from(groupedImpacts.entries())
    .sort(([monthA], [monthB]) => monthB.localeCompare(monthA))
    .map(([month, monthImpacts]) => ({
      month,
      label: new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }),
      impacts: monthImpacts,
    }))
}

const ImpactArchive = () => {
  const impactMonths = groupImpactsByMonth(impacts)

  return (
    <section aria-labelledby="impact-archive-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h1
          id="impact-archive-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Impact Post Archive
        </h1>

        <div className="space-y-6">
          {impactMonths.map(({ month, label, impacts: monthImpacts }) => (
            <details
              key={month}
              className="rounded-lg border border-[#D20B39]/30 bg-white p-6 shadow-sm sm:p-8"
            >
              <summary className="cursor-pointer text-[1.625rem] font-[600] leading-[120%] lato-font">
                {label}
              </summary>
              <div className="mt-6 space-y-6">
                {monthImpacts.map((impact) => (
                  <ImpactCard
                    key={`${impact.date}-${impact.title}`}
                    impact={impact}
                    titleLevel={2}
                  />
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ImpactArchive
