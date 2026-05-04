import type { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/menu/list',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '请求成功',
        data: [{
            id: '1',
            name: '系统管理',
            icon: 'icon-system',
            path: '/system',
            children: [{
              id: '1-1',
              name: '用户管理',
              icon: 'icon-user',
              path: '/system/user'
            }, {
              id: '1-2',
              name: '角色管理',
              icon: 'icon-role',
              path: '/system/role'
            }
            ]
        }]
      }
    }
  }
] as MockMethod[]