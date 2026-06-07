const defaultTitle = 'Vue Admin Template Next'

export function getPageTitle(pageTitle: unknown) {
  if (typeof pageTitle === 'string' && pageTitle) {
    return `${pageTitle} - ${defaultTitle}`
  }
  return defaultTitle
}
