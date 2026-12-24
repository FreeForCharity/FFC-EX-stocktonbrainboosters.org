import React from 'react'
import { announcements } from '@/data/announcements'
import { announcementsSectionVisible } from '@/lib/section-visibility'
import { eventsFacebookPageUrl } from '@/lib/site.config'
import AnnouncementCard from '@/components/announcements/AnnouncementCard'

const Announcements = () => {
  if (!announcementsSectionVisible()) return null

  const recentAnnouncements = announcements.slice(0, 3)
  const facebookPageUrl = eventsFacebookPageUrl()

  return (
    <section id="announcements" aria-labelledby="announcements-heading" className="py-[52px]">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <h2
          id="announcements-heading"
          className="mb-[40px] text-center text-[2.5rem] font-[400] leading-[100%] tracking-[0] lg:text-[3rem] faustina-font"
        >
          Recent Facebook Posts
        </h2>

        <div className="space-y-6">
          {recentAnnouncements.map((announcement) => (
            <AnnouncementCard
              key={`${announcement.date}-${announcement.title}`}
              announcement={announcement}
              titleLevel={3}
            />
          ))}
        </div>
        {facebookPageUrl && (
          <div className="mt-8 text-center">
            <a
              href={facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Stockton Brain Boosters on Facebook (opens in new tab)"
              className="inline-flex rounded-[27px] items-center justify-center px-[32px] py-[18px] text-white bg-primary text-[1.25rem] font-[400] lato-font"
            >
              Follow Stockton Brain Boosters on Facebook
            </a>
          </div>
        )}
      </div>
      <div className="mx-auto mt-[80px] w-[95%] border border-primary"></div>
    </section>
  )
}

export default Announcements
