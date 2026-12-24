import React from 'react'
import Image from 'next/image'
import type { Announcement } from '@/data/announcements'
import { assetPath } from '@/lib/assetPath'
import { isPending, mailtoHref, publishedPhone, siteConfig } from '@/lib/site.config'
import PendingNote from '@/components/ui/PendingNote'

type AnnouncementCardProps = {
  announcement: Announcement
  titleLevel: 2 | 3 | 4
}

const formatAnnouncementDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

const AnnouncementCard = ({ announcement, titleLevel }: AnnouncementCardProps) => {
  const Title = titleLevel === 2 ? 'h2' : titleLevel === 3 ? 'h3' : 'h4'
  const email = siteConfig.contactEmail.trim()
  const phone = publishedPhone()
  const emailPending = isPending('email')
  const phonePending = isPending('phone')

  return (
    <article className="rounded-lg border border-[#D20B39]/30 bg-white p-6 shadow-sm sm:p-8">
      <details className="group">
        <summary className="relative cursor-pointer list-none pr-10 [&::-webkit-details-marker]:hidden">
          <time dateTime={announcement.date} className="mb-2 block text-sm text-gray-600 lato-font">
            {formatAnnouncementDate(announcement.date)}
          </time>
          <Title className="text-[1.375rem] font-bold leading-snug lato-font">
            {announcement.title}
          </Title>
          <span
            className="absolute right-0 top-1 flex h-6 w-6 items-center justify-center"
            aria-hidden="true"
          >
            <Image
              src={assetPath('/Svgs/down-arrow.svg')}
              alt=""
              width={42}
              height={19}
              className="group-open:hidden"
            />
            <Image
              src={assetPath('/Svgs/up-arrow.svg')}
              alt=""
              width={42}
              height={17}
              className="hidden group-open:block"
            />
          </span>
        </summary>
        <div className="mt-4">
          <p className="whitespace-pre-line text-[1.0625rem] leading-[150%] lato-font">
            {announcement.description}
          </p>
          <footer className="mt-5 border-t border-gray-200 pt-4 text-[1rem] leading-[150%] lato-font">
            <p>To donate or get involved:</p>
            {emailPending ? (
              <div>
                <p>Email:</p>
                <PendingNote />
              </div>
            ) : (
              email && (
                <p>
                  Email:{' '}
                  <a href={mailtoHref()} className="text-primary underline">
                    {email}
                  </a>
                </p>
              )
            )}
            {phonePending ? (
              <div>
                <p>Call or Text:</p>
                <PendingNote />
              </div>
            ) : (
              phone && (
                <p>
                  Call or Text:{' '}
                  <a href={`tel:${phone.tel}`} className="text-primary underline">
                    {phone.display}
                  </a>{' '}
                  (
                  <a href={`sms:${phone.tel}`} className="text-primary underline">
                    send a text
                  </a>
                  )
                </p>
              )
            )}
          </footer>
        </div>
      </details>
    </article>
  )
}

export default AnnouncementCard
