import type { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/dashboard/overview',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: {
          totalSales: 128600,
          salesChange: 12.5,
          orderCount: 328,
          orderChange: 8.3,
          userCount: 12580,
          userChange: -2.1,
          activityRate: 68.5,
          activityChange: 5.2
        }
      }
    }
  },
  {
    url: '/api/dashboard/salesTrend',
    method: 'get',
    response: () => {
      const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
      const sales = [12000, 15000, 18000, 14000, 22000, 28000, 25000, 30000, 28000, 32000, 35000, 38000]
      
      return {
        code: 200,
        message: '获取成功',
        data: months.map((month, index) => ({
          month,
          value: sales[index]
        }))
      }
    }
  },
  {
    url: '/api/dashboard/category',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: [
          { name: '电子产品', value: 35 },
          { name: '服装配饰', value: 25 },
          { name: '家居用品', value: 20 },
          { name: '食品饮料', value: 15 },
          { name: '其他', value: 5 }
        ]
      }
    }
  },
  {
    url: '/api/dashboard/orders',
    method: 'get',
    response: () => {
      const statuses = ['completed', 'processing', 'pending', 'cancelled']
      const customers = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十']
      
      const orders = Array.from({ length: 10 }, (_, i) => ({
        id: `ORD20240115${String(i + 1).padStart(3, '0')}`,
        customer: customers[i % customers.length],
        amount: Math.floor(Math.random() * 5000) + 100,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        time: `2024-01-15 ${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
      }))
      
      return {
        code: 200,
        message: '获取成功',
        data: orders
      }
    }
  },
  {
    url: '/api/dashboard/announcements',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: '获取成功',
        data: [
          { id: '1', title: '系统维护通知', content: '系统将于今晚22:00-00:00进行维护升级', time: '2024-01-15', status: 'important' },
          { id: '2', title: '新功能上线：数据分析报表', content: '新增多维度数据分析报表功能', time: '2024-01-14', status: 'success' },
          { id: '3', title: '安全更新提醒', content: '请及时更新密码以保障账户安全', time: '2024-01-13', status: 'warning' },
          { id: '4', title: '订单系统优化完成', content: '订单处理速度提升50%', time: '2024-01-12', status: 'info' },
          { id: '5', title: 'API接口更新', content: 'v2.0版本API接口已发布', time: '2024-01-11', status: 'info' }
        ]
      }
    }
  }
] as MockMethod[]