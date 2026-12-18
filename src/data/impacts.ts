import dineWithPurpose from './impacts/dine-with-purpose-fundraising-series.json'
import preservingOurCommunitiesStories from './impacts/preserving-our-communities-stories-one-frame-at-a-time.json'
import stocktonSchoolsChessClub from './impacts/stockton-schools-chess-club-donation.json'
import stocktonsRoboticsProgram from './impacts/stocktons-robotics-program-building-for-the-future.json'

export type Impact = {
  date: string
  title: string
  description: string
}

export const impacts: Impact[] = [
  preservingOurCommunitiesStories,
  stocktonSchoolsChessClub,
  stocktonsRoboticsProgram,
  dineWithPurpose,
].sort((a, b) => b.date.localeCompare(a.date))
