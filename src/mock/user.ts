import type { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/user/login',
    method: 'post',
    response: ({ body }: { body: { username: string; password: string } }) => {
      const { username, password } = body
      
      if (username === 'admin' && password === '123456') {
        return {
          code: 200,
          message: '登录成功',
          data: {
            id: '1',
            token: 'admin-token',
            refreshToken: 'admin-refresh-token',
            expires: 86400 * 7,
            // userInfo: {
            //   id: '1',
            //   username: 'admin',
            //   name: '管理员',
            //   avatar: '',
            //   roles: ['admin'],
            //   permissions: ['dashboard:view', 'system:manage', 'system:user:view', 'system:role:view', 'system:menu:view', 'system:permission:view', 'data:view', 'data:analysis:view', 'data:report:view', 'operation:manage', 'operation:log:view', 'operation:monitor:view']
            // }
          }
        }
      }
      
      if (username === 'user' && password === '123456') {
        return {
          code: 200,
          message: '登录成功',
          data: {
            token: 'user-token',
            userInfo: {
              id: '2',
              username: 'user',
              name: '普通用户',
              avatar: '',
              roles: ['user'],
              permissions: ['dashboard:view', 'data:view', 'data:analysis:view', 'data:report:view']
            }
          }
        }
      }
      
      return {
        code: -1,
        message: '用户名或密码错误',
        data: null
      }
    }
  },
  {
    url: '/api/userInfo/:id',
    method: 'get',
    response: ({ headers }: { headers: { authorization?: string } }) => {
      // const token = headers.authorization?.replace('Bearer ', '')
      
      // if (token === 'admin-token') {
        return {
          code: 200,
          message: '获取成功',
          data: {
            id: '1',
            username: 'admin',
            name: '管理员',
            avatar: '',
            email: 'admin@example.com',
            phone: '13800138000',
            roles: ['admin'],
            permissions: ['dashboard:view', 'system:manage', 'system:user:view', 'system:role:view', 'system:menu:view', 'system:permission:view', 'data:view', 'data:analysis:view', 'data:report:view', 'operation:manage', 'operation:log:view', 'operation:monitor:view'],
            createdAt: '2024-01-01 00:00:00'
          }
        }
      // }
      
      // if (token === 'user-token') {
      //   return {
      //     code: 200,
      //     message: '获取成功',
      //     data: {
      //       id: '2',
      //       username: 'user',
      //       name: '普通用户',
      //       avatar: '',
      //       email: 'user@example.com',
      //       phone: '13800138001',
      //       roles: ['user'],
      //       permissions: ['dashboard:view', 'data:view', 'data:analysis:view', 'data:report:view'],
      //       createdAt: '2024-01-02 00:00:00'
      //     }
      //   }
      // }
      
      // return {
      //   code: 401,
      //   message: 'token无效',
      //   data: null
      // }
    }
  },
  {
    url: '/api/user/logout',
    method: 'post',
    response: () => {
      return {
        code: 200,
        message: '退出成功',
        data: null
      }
    }
  },
  {
    url: '/api/user/list',
    method: 'get',
    response: ({ query }: { query: Record<string, string | string[]> }) => {
      const page = parseInt(query.page as string) || 1
      const size = parseInt(query.size as string) || 10
      const total = 50
      
      const users = Array.from({ length: Math.min(size, total - (page - 1) * size) }, (_, i) => ({
        id: `${(page - 1) * size + i + 1}`,
        username: `user${(page - 1) * size + i + 1}`,
        name: `用户${(page - 1) * size + i + 1}`,
        email: `user${(page - 1) * size + i + 1}@example.com`,
        phone: `13800138${String((page - 1) * size + i + 1).padStart(3, '0')}`,
        roles: ['user'],
        status: Math.random() > 0.2 ? 1 : 0,
        createdAt: `2024-0${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`
      }))
      
      return {
        code: 200,
        message: '获取成功',
        data: {
          list: users,
          pagination: {
            page,
            size,
            total,
            pages: Math.ceil(total / size)
          }
        }
      }
    }
  }
] as MockMethod[]