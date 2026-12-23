import type { Metadata } from 'next'
import AnnouncementArchive from '@/components/announcement-archive'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: 'Announcement Archive',
  description: `Browse ${siteConfig.name} announcements, organized by month.`,
  alternates: {
    canonical: '/announcements',
  },
}

export default function AnnouncementArchivePage() {
  return <AnnouncementArchive />
}
