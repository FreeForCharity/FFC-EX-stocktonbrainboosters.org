import type { Metadata } from 'next'
import ImpactArchive from '@/components/impact-archive'
import { siteConfig } from '@/lib/site.config'

export const metadata: Metadata = {
  title: 'Impact Post Archive',
  description: `Browse ${siteConfig.name} impact updates, organized by month.`,
  alternates: {
    canonical: '/impact-list',
  },
}

export default function ImpactArchivePage() {
  return <ImpactArchive />
}
