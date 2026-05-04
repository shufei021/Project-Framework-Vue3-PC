import type { App, Component } from 'vue'

const coms = import.meta.glob('@/components/**/*.vue', { eager: true })

export const components = Object.keys(coms).reduce((acc, cur) => {
  const match = cur.match(/\/([^/]+)\/index\.vue$/)
  const comName = match ? match[1] : null
  if (comName) acc[comName] = (coms[cur] as { default: Component }).default
  return acc
}, {} as Record<string, Component>)

export const setupComponents = (app: App) => {
  Object.keys(components).forEach(key => {
    app.component(key, components[key])
  })
}
