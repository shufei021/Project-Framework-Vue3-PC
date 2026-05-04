import type { MockMethod } from 'vite-plugin-mock'
import userMock from './user'
import dashboardMock from './dashboard'
import menu from './menu'

const mockModules: MockMethod[][] = [
  userMock,
  dashboardMock,
  menu
]

export const mockList = mockModules.flat() as MockMethod[]

export default mockList