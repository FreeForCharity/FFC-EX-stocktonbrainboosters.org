import dineWithPurpose from './impacts/dine-with-purpose-fundraising-series.json'
import stocktonsRoboticsProgram from './impacts/stocktons-robotics-program-building-for-the-future.json'

export type Impact = {
  date: string
  title: string
  description: string
}

export const impacts: Impact[] = [stocktonsRoboticsProgram, dineWithPurpose].sort((a, b) =>
  b.date.localeCompare(a.date)
)
