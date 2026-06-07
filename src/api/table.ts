export interface TableItem {
  id: number
  title: string
  author: string
  status: 'published' | 'draft'
  pageviews: number
  createdAt: string
}

export function getTableList(): Promise<TableItem[]> {
  return Promise.resolve([
    {
      id: 1001,
      title: 'Vue3 migration checklist',
      author: 'Admin',
      status: 'published',
      pageviews: 4288,
      createdAt: '2026-05-26',
    },
    {
      id: 1002,
      title: 'Element Plus form patterns',
      author: 'Editor',
      status: 'draft',
      pageviews: 1260,
      createdAt: '2026-05-20',
    },
    {
      id: 1003,
      title: 'Vite build optimization',
      author: 'Admin',
      status: 'published',
      pageviews: 8731,
      createdAt: '2026-05-12',
    },
  ])
}
