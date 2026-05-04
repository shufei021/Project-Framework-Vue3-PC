/**
 * 中文语言包
 */
export default {
    // ============================================================
    // 通用
    // ============================================================
    common: {
      confirm: '确认',
      cancel: '取消',
      save: '保存',
      submit: '提交',
      reset: '重置',
      search: '搜索',
      add: '新增',
      edit: '编辑',
      delete: '删除',
      remove: '移除',
      batchDelete: '批量删除',
      export: '导出',
      import: '导入',
      download: '下载',
      upload: '上传',
      refresh: '刷新',
      preview: '预览',
      detail: '详情',
      back: '返回',
      close: '关闭',
      more: '更多',
      yes: '是',
      no: '否',
      success: '成功',
      failed: '失败',
      warning: '警告',
      info: '提示',
      loading: '加载中...',
      noData: '暂无数据',
      pleaseSelect: '请选择',
      pleaseInput: '请输入',
      operating: '操作',
      operation: '操作',
      status: '状态',
      remark: '备注',
      sort: '排序',
      createTime: '创建时间',
      updateTime: '更新时间',
      action: '操作',
      index: '序号',
      enabled: '启用',
      disabled: '禁用',
      normal: '正常',
      abnormal: '异常'
    },
  
    // ============================================================
    // 导航与布局
    // ============================================================
    navbar: {
      home: '首页',
      fullscreen: '全屏',
      exitFullscreen: '退出全屏',
      refreshPage: '刷新页面',
      sizeChange: '布局大小',
      globalSearch: '全局搜索',
      language: '语言',
      theme: '主题',
      darkMode: '暗黑模式',
      lightMode: '浅色模式',
      layoutSettings: '布局设置',
      personalCenter: '个人中心',
      changePassword: '修改密码',
      logout: '退出登录',
      logoutConfirm: '确定要退出登录吗？'
    },
  
    sidebar: {
      collapse: '折叠',
      expand: '展开'
    },
  
    tagsView: {
      refresh: '刷新',
      close: '关闭',
      closeCurrent: '关闭当前',
      closeLeft: '关闭左侧',
      closeRight: '关闭右侧',
      closeOther: '关闭其他',
      closeAll: '关闭全部',
      fullscreen: '全屏'
    },
  
    breadcrumb: {
      home: '首页'
    },
  
    // ============================================================
    // 登录
    // ============================================================
    login: {
      title: '系统登录',
      subtitle: '后台管理系统',
      username: '用户名',
      usernamePlaceholder: '请输入用户名',
      password: '密码',
      passwordPlaceholder: '请输入密码',
      captcha: '验证码',
      captchaPlaceholder: '请输入验证码',
      remember: '记住密码',
      forgotPassword: '忘记密码',
      login: '登 录',
      loggingIn: '登录中...',
      loginSuccess: '登录成功',
      loginFailed: '登录失败',
      usernameRequired: '请输入用户名',
      passwordRequired: '请输入密码',
      captchaRequired: '请输入验证码',
      register: '注册账号',
      thirdPartyLogin: '第三方登录',
      wechatLogin: '微信登录',
      alipayLogin: '支付宝登录'
    },
  
    // ============================================================
    // 仪表盘
    // ============================================================
    dashboard: {
      title: '仪表盘',
      analysis: '分析页',
      monitor: '监控页',
      workplace: '工作台',
      totalUsers: '总用户数',
      totalOrders: '总订单数',
      totalSales: '总销售额',
      totalVisits: '总访问量',
      todayUsers: '今日新增',
      todayOrders: '今日订单',
      todaySales: '今日销售额',
      conversionRate: '转化率',
      trend: '趋势',
      ranking: '排名',
      hotSearch: '热门搜索',
      salesCategory: '销售类别占比',
      visitData: '访问数据',
      visitTrend: '访问趋势',
      salesTrend: '销售趋势',
      userGrowth: '用户增长',
      orderStatistics: '订单统计',
      realTime: '实时',
      systemInfo: '系统信息',
      version: '版本',
      os: '操作系统',
      browser: '浏览器'
    },
  
    // ============================================================
    // 系统管理
    // ============================================================
    system: {
      title: '系统管理',
      // 用户管理
      user: {
        title: '用户管理',
        username: '用户名',
        nickname: '昵称',
        realName: '真实姓名',
        email: '邮箱',
        phone: '手机号',
        gender: '性别',
        male: '男',
        female: '女',
        unknown: '未知',
        password: '密码',
        newPassword: '新密码',
        confirmPassword: '确认密码',
        oldPassword: '原密码',
        dept: '所属部门',
        role: '所属角色',
        status: '状态',
        createUser: '新增用户',
        editUser: '编辑用户',
        userDetail: '用户详情',
        resetPassword: '重置密码',
        resetPasswordConfirm: '确定要重置该用户的密码吗？重置后密码为默认密码',
        resetPasswordSuccess: '密码重置成功',
        assignRole: '分配角色',
        assignRoleTitle: '为用户 {name} 分配角色',
        importUser: '导入用户',
        exportUser: '导出用户',
        downloadTemplate: '下载模板',
        deptTree: '部门树',
        roleList: '角色列表',
        placeholder: {
          username: '请输入用户名',
          nickname: '请输入昵称',
          email: '请输入邮箱',
          phone: '请输入手机号',
          password: '请输入密码',
          confirmPassword: '请再次输入密码',
          dept: '请选择部门',
          role: '请选择角色'
        },
        rules: {
          usernameRequired: '用户名不能为空',
          usernameLength: '用户名长度在 2 到 20 个字符',
          nicknameRequired: '昵称不能为空',
          passwordRequired: '密码不能为空',
          passwordLength: '密码长度在 6 到 20 个字符',
          confirmPasswordRequired: '确认密码不能为空',
          passwordNotMatch: '两次输入的密码不一致',
          emailFormat: '邮箱格式不正确',
          phoneFormat: '手机号格式不正确',
          roleRequired: '请选择角色'
        }
      },
  
      // 角色管理
      role: {
        title: '角色管理',
        roleName: '角色名称',
        roleKey: '角色标识',
        roleSort: '角色排序',
        status: '状态',
        createRole: '新增角色',
        editRole: '编辑角色',
        assignPermission: '分配权限',
        assignPermissionTitle: '为角色 {name} 分配权限',
        dataScope: '数据权限',
        menuPermission: '菜单权限',
        permissionDesc: '权限说明',
        placeholder: {
          roleName: '请输入角色名称',
          roleKey: '请输入角色标识',
          roleSort: '请输入排序号'
        },
        rules: {
          roleNameRequired: '角色名称不能为空',
          roleKeyRequired: '角色标识不能为空'
        }
      },
  
      // 菜单管理
      menu: {
        title: '菜单管理',
        menuName: '菜单名称',
        parentMenu: '上级菜单',
        menuType: '菜单类型',
        menuIcon: '菜单图标',
        menuPath: '路由路径',
        componentPath: '组件路径',
        permission: '权限标识',
        isHidden: '是否隐藏',
        isCache: '是否缓存',
        isFrame: '是否外链',
        menuSort: '排序',
        selectIcon: '选择图标',
        parentMenuPlaceholder: '选择上级菜单（留空为顶级菜单）',
        iconPlaceholder: '点击选择图标',
        types: {
          directory: '目录',
          menu: '菜单',
          button: '按钮'
        },
        placeholder: {
          menuName: '请输入菜单名称',
          menuPath: '请输入路由路径',
          componentPath: '请输入组件路径',
          permission: '请输入权限标识'
        },
        rules: {
          menuNameRequired: '菜单名称不能为空',
          pathRequired: '路由路径不能为空',
          sortRequired: '排序不能为空'
        }
      },
  
      // 部门管理
      dept: {
        title: '部门管理',
        deptName: '部门名称',
        parentDept: '上级部门',
        deptSort: '排序',
        leader: '负责人',
        phone: '联系电话',
        email: '邮箱',
        status: '状态',
        createDept: '新增部门',
        editDept: '编辑部门',
        parentDeptPlaceholder: '选择上级部门（留空为顶级部门）',
        placeholder: {
          deptName: '请输入部门名称',
          leader: '请输入负责人',
          phone: '请输入联系电话',
          email: '请输入邮箱'
        },
        rules: {
          deptNameRequired: '部门名称不能为空'
        }
      },
  
      // 字典管理
      dict: {
        title: '字典管理',
        dictType: '字典类型',
        dictName: '字典名称',
        dictCode: '字典编码',
        dictValue: '字典值',
        dictSort: '排序',
        cssClass: '样式类名',
        isDefault: '是否默认',
        createDictType: '新增字典类型',
        editDictType: '编辑字典类型',
        createDictData: '新增字典数据',
        editDictData: '编辑字典数据',
        dictData: '字典数据',
        placeholder: {
          dictName: '请输入字典名称',
          dictType: '请输入字典类型',
          dictLabel: '请输入字典标签',
          dictValue: '请输入字典值'
        }
      },
  
      // 通知公告
      notice: {
        title: '通知公告',
        noticeTitle: '公告标题',
        noticeType: '公告类型',
        noticeContent: '公告内容',
        publishStatus: '发布状态',
        createNotice: '新增公告',
        editNotice: '编辑公告',
        publish: '发布',
        revoke: '撤销',
        published: '已发布',
        draft: '草稿',
        revoked: '已撤销',
        viewNotice: '查看公告',
        types: {
          notice: '通知',
          announcement: '公告',
          news: '新闻'
        },
        placeholder: {
          noticeTitle: '请输入公告标题',
          noticeContent: '请输入公告内容'
        }
      },
  
      // 日志管理
      log: {
        title: '日志管理',
        operationLog: '操作日志',
        loginLog: '登录日志',
        operator: '操作人',
        operationModule: '操作模块',
        operationType: '操作类型',
        operationContent: '操作内容',
        requestMethod: '请求方式',
        requestUrl: '请求地址',
        requestParams: '请求参数',
        responseResult: '响应结果',
        ipAddress: 'IP 地址',
        location: '登录地点',
        browser: '浏览器',
        os: '操作系统',
        loginTime: '登录时间',
        executionTime: '执行耗时',
        success: '成功',
        fail: '失败',
        exportLog: '导出日志',
        clearLog: '清空日志',
        clearLogConfirm: '确定要清空日志吗？此操作不可恢复',
        detail: '日志详情',
        types: {
          query: '查询',
          add: '新增',
          update: '修改',
          delete: '删除',
          export: '导出',
          import: '导入',
          upload: '上传',
          download: '下载',
          login: '登录',
          logout: '退出',
          other: '其他'
        }
      }
    },
  
    // ============================================================
    // 内容管理
    // ============================================================
    content: {
      title: '内容管理',
      article: {
        title: '文章管理',
        articleTitle: '文章标题',
        category: '分类',
        tags: '标签',
        author: '作者',
        coverImage: '封面图',
        summary: '摘要',
        content: '内容',
        topStatus: '置顶',
        commentStatus: '评论',
        viewCount: '浏览量',
        likeCount: '点赞数',
        createArticle: '新建文章',
        editArticle: '编辑文章',
        publish: '发布',
        draft: '草稿',
        preview: '预览',
        placeholder: {
          title: '请输入文章标题',
          category: '请选择分类',
          tags: '请选择标签',
          summary: '请输入文章摘要',
          content: '请输入文章内容'
        }
      },
      category: {
        title: '分类管理',
        categoryName: '分类名称',
        parentCategory: '上级分类',
        categoryDesc: '分类描述',
        createCategory: '新增分类',
        editCategory: '编辑分类',
        placeholder: {
          categoryName: '请输入分类名称',
          categoryDesc: '请输入分类描述'
        }
      },
      tags: {
        title: '标签管理',
        tagName: '标签名称',
        createTag: '新增标签',
        editTag: '编辑标签',
        placeholder: {
          tagName: '请输入标签名称'
        }
      },
      comments: {
        title: '评论管理',
        content: '评论内容',
        commentator: '评论者',
        articleTitle: '文章标题',
        status: '状态',
        pass: '通过',
        reject: '驳回',
        reply: '回复',
        replyPlaceholder: '请输入回复内容'
      }
    },
  
    // ============================================================
    // 文件管理
    // ============================================================
    file: {
      title: '文件管理',
      fileName: '文件名',
      fileType: '文件类型',
      fileSize: '文件大小',
      filePath: '文件路径',
      createFolder: '新建文件夹',
      folderName: '文件夹名称',
      uploadFile: '上传文件',
      uploadSuccess: '文件上传成功',
      uploadFailed: '文件上传失败',
      deleteConfirm: '确定要删除该文件吗？',
      previewNotSupported: '该文件类型不支持预览',
      maxSize: '文件大小不能超过 {size}MB',
      allowedTypes: '支持的文件类型: {types}'
    },
  
    // ============================================================
    // 错误页面
    // ============================================================
    error: {
      page404: {
        title: '404',
        message: '抱歉，您访问的页面不存在',
        tip: '请检查您输入的网址是否正确，或点击以下按钮返回首页',
        backHome: '返回首页'
      },
      page403: {
        title: '403',
        message: '抱歉，您没有权限访问该页面',
        tip: '请联系管理员获取权限',
        backHome: '返回首页'
      },
      page500: {
        title: '500',
        message: '服务器内部错误',
        tip: '请稍后重试，或联系管理员',
        backHome: '返回首页'
      }
    },
  
    // ============================================================
    // 结果页面
    // ============================================================
    result: {
      success: {
        title: '操作成功',
        subtitle: '您的操作已成功完成',
        description: '系统将在 {seconds} 秒后自动跳转，或点击下方按钮手动跳转',
        backToList: '返回列表',
        continueEdit: '继续编辑'
      },
      fail: {
        title: '操作失败',
        subtitle: '请检查后重试',
        backToList: '返回列表',
        retry: '重新提交'
      }
    },
  
    // ============================================================
    // 表单验证消息
    // ============================================================
    validate: {
      required: '{field}不能为空',
      length: '{field}长度在 {min} 到 {max} 个字符',
      min: '{field}不能小于 {min}',
      max: '{field}不能大于 {max}',
      email: '请输入正确的邮箱格式',
      phone: '请输入正确的手机号',
      url: '请输入正确的网址',
      number: '请输入数字',
      integer: '请输入整数',
      date: '请输入正确的日期格式',
      idCard: '请输入正确的身份证号'
    },
  
    // ============================================================
    // 时间相关
    // ============================================================
    time: {
      just: '刚刚',
      minutesAgo: '{n}分钟前',
      hoursAgo: '{n}小时前',
      daysAgo: '{n}天前',
      weeksAgo: '{n}周前',
      monthsAgo: '{n}个月前',
      yearsAgo: '{n}年前',
      today: '今天',
      yesterday: '昨天',
      tomorrow: '明天',
      thisWeek: '本周',
      lastWeek: '上周',
      thisMonth: '本月',
      lastMonth: '上月'
    },
  
    // ============================================================
    // 快捷键
    // ============================================================
    shortcut: {
      title: '快捷键',
      search: '搜索',
      refresh: '刷新',
      closeCurrent: '关闭当前标签',
      closeAll: '关闭所有标签',
      toggleSidebar: '切换侧边栏'
    }
  }