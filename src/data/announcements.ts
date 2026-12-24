import stocktonStepsGiftedProgram from './announcements/2026-12-10-donation-to-the-stockton-r-i-school-steps-gifted-program.json'
import dineWithPurpose from './announcements/2026-12-02-dine-with-purpose-fundraising-series.json'
import preservingOurCommunitiesStories from './announcements/2026-12-17-preserving-our-communities-stories-one-frame-at-a-time.json'
import stocktonSchoolsChessClub from './announcements/2026-12-15-stockton-schools-chess-club-donation.json'
import exampleOfAnotherPostOnTheSameDate from './announcements/2026-12-15-example-of-another-post-on-the-same-date.json'
import stocktonsRoboticsProgram from './announcements/2026-12-14-stocktons-robotics-program-building-for-the-future.json'
import exampleOfAPostInADifferentMonth from './announcements/2026-11-22-example-of-a-post-in-a-different-month.json'

export type Announcement = {
  date: string
  postOrder: number
  title: string
  description: string
}

export const announcements: Announcement[] = [
  preservingOurCommunitiesStories,
  stocktonSchoolsChessClub,
  exampleOfAnotherPostOnTheSameDate,
  stocktonsRoboticsProgram,
  stocktonStepsGiftedProgram,
  dineWithPurpose,
  exampleOfAPostInADifferentMonth,
].sort((a, b) => b.date.localeCompare(a.date) || a.postOrder - b.postOrder)
