import React from 'react'
import Link from 'next/link'
import { announcements } from '@/data/announcements'
import { announcementsSectionVisible } from '@/lib/section-visibility'
import AnnouncementCard from '@/components/announcements/AnnouncementCard'

const Announcements = () => {
  if (!announcementsSectionVisible()) return null

  const recentAnnouncements = announcements.slice(0, 3)
  const priorAnnouncements = announcements.slice(3, 6)

  return (
    <section id="announcements" aria-labelledby="announcements-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h2
          id="announcements-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Announcements
        </h2>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <aside aria-labelledby="announcement-archive-heading">
            <h3
              id="announcement-archive-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              Prior Updates
            </h3>
            <ol className="space-y-5">
              {priorAnnouncements.map((announcement) => (
                <li
                  key={`${announcement.date}-${announcement.title}`}
                  className="border-b border-gray-200 pb-4"
                >
                  <details>
                    <summary className="cursor-pointer">
                      <time
                        dateTime={announcement.date}
                        className="mb-1 block text-sm text-gray-600 lato-font"
                      >
                        {new Date(`${announcement.date}T00:00:00Z`).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          timeZone: 'UTC',
                        })}
                      </time>
                      <h4 className="text-base font-semibold leading-snug lato-font">
                        {announcement.title}
                      </h4>
                    </summary>
                    <p className="mt-2 whitespace-pre-line text-[1rem] leading-[150%] lato-font">
                      {announcement.description}
                    </p>
                  </details>
                </li>
              ))}
            </ol>
            {announcements.length > 6 && (
              <Link href="/announcements" className="mt-5 inline-block text-primary underline">
                View all announcements
              </Link>
            )}
          </aside>

          <div aria-labelledby="recent-announcements-heading">
            <h3
              id="recent-announcements-heading"
              className="mb-5 text-[1.625rem] font-[600] leading-[120%] lato-font"
            >
              Recent Updates
            </h3>
            <div className="space-y-6">
              {recentAnnouncements.map((announcement) => (
                <AnnouncementCard
                  key={`${announcement.date}-${announcement.title}`}
                  announcement={announcement}
                  titleLevel={4}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[80px] w-[95%] border border-primary"></div>
    </section>
  )
}

export default Announcements
