import React from 'react'
import { announcements, type Announcement } from '@/data/announcements'
import AnnouncementCard from '@/components/announcements/AnnouncementCard'

const groupAnnouncementsByMonth = (items: Announcement[]) => {
  const groupedAnnouncements = new Map<string, Announcement[]>()

  items.forEach((announcement) => {
    const month = announcement.date.slice(0, 7)
    const monthAnnouncements = groupedAnnouncements.get(month) ?? []
    monthAnnouncements.push(announcement)
    groupedAnnouncements.set(month, monthAnnouncements)
  })

  return Array.from(groupedAnnouncements.entries())
    .sort(([monthA], [monthB]) => monthB.localeCompare(monthA))
    .map(([month, monthAnnouncements]) => ({
      month,
      label: new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        timeZone: 'UTC',
      }),
      announcements: monthAnnouncements,
    }))
}

const AnnouncementArchive = () => {
  const announcementMonths = groupAnnouncementsByMonth(announcements)

  return (
    <section aria-labelledby="announcement-archive-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h1
          id="announcement-archive-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Announcement Archive
        </h1>

        <div className="space-y-6">
          {announcementMonths.map(({ month, label, announcements: monthAnnouncements }) => (
            <details
              key={month}
              className="rounded-lg border border-[#D20B39]/30 bg-white p-6 shadow-sm sm:p-8"
            >
              <summary className="cursor-pointer text-[1.625rem] font-[600] leading-[120%] lato-font">
                {label}
              </summary>
              <div className="mt-6 space-y-6">
                {monthAnnouncements.map((announcement) => (
                  <AnnouncementCard
                    key={`${announcement.date}-${announcement.title}`}
                    announcement={announcement}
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

export default AnnouncementArchive
