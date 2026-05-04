/**
 * English language pack
 */
export default {
    // ============================================================
    // Common
    // ============================================================
    common: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      save: 'Save',
      submit: 'Submit',
      reset: 'Reset',
      search: 'Search',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      remove: 'Remove',
      batchDelete: 'Batch Delete',
      export: 'Export',
      import: 'Import',
      download: 'Download',
      upload: 'Upload',
      refresh: 'Refresh',
      preview: 'Preview',
      detail: 'Detail',
      back: 'Back',
      close: 'Close',
      more: 'More',
      yes: 'Yes',
      no: 'No',
      success: 'Success',
      failed: 'Failed',
      warning: 'Warning',
      info: 'Info',
      loading: 'Loading...',
      noData: 'No Data',
      pleaseSelect: 'Please select',
      pleaseInput: 'Please input',
      operating: 'Operating',
      operation: 'Operation',
      status: 'Status',
      remark: 'Remark',
      sort: 'Sort',
      createTime: 'Create Time',
      updateTime: 'Update Time',
      action: 'Action',
      index: 'Index',
      enabled: 'Enabled',
      disabled: 'Disabled',
      normal: 'Normal',
      abnormal: 'Abnormal'
    },
  
    // ============================================================
    // Navigation & Layout
    // ============================================================
    navbar: {
      home: 'Home',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      refreshPage: 'Refresh Page',
      sizeChange: 'Size',
      globalSearch: 'Global Search',
      language: 'Language',
      theme: 'Theme',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      layoutSettings: 'Layout Settings',
      personalCenter: 'Personal Center',
      changePassword: 'Change Password',
      logout: 'Logout',
      logoutConfirm: 'Are you sure you want to logout?'
    },
  
    sidebar: {
      collapse: 'Collapse',
      expand: 'Expand'
    },
  
    tagsView: {
      refresh: 'Refresh',
      close: 'Close',
      closeCurrent: 'Close Current',
      closeLeft: 'Close Left',
      closeRight: 'Close Right',
      closeOther: 'Close Other',
      closeAll: 'Close All',
      fullscreen: 'Fullscreen'
    },
  
    breadcrumb: {
      home: 'Home'
    },
  
    // ============================================================
    // Login
    // ============================================================
    login: {
      title: 'System Login',
      subtitle: 'Admin System',
      username: 'Username',
      usernamePlaceholder: 'Please enter username',
      password: 'Password',
      passwordPlaceholder: 'Please enter password',
      captcha: 'Captcha',
      captchaPlaceholder: 'Please enter captcha',
      remember: 'Remember me',
      forgotPassword: 'Forgot password?',
      login: 'Login',
      loggingIn: 'Logging in...',
      loginSuccess: 'Login successful',
      loginFailed: 'Login failed',
      usernameRequired: 'Username is required',
      passwordRequired: 'Password is required',
      captchaRequired: 'Captcha is required',
      register: 'Register',
      thirdPartyLogin: 'Third Party Login',
      wechatLogin: 'WeChat Login',
      alipayLogin: 'Alipay Login'
    },
  
    // ============================================================
    // Dashboard
    // ============================================================
    dashboard: {
      title: 'Dashboard',
      analysis: 'Analysis',
      monitor: 'Monitor',
      workplace: 'Workplace',
      totalUsers: 'Total Users',
      totalOrders: 'Total Orders',
      totalSales: 'Total Sales',
      totalVisits: 'Total Visits',
      todayUsers: 'New Users Today',
      todayOrders: 'Orders Today',
      todaySales: 'Sales Today',
      conversionRate: 'Conversion Rate',
      trend: 'Trend',
      ranking: 'Ranking',
      hotSearch: 'Hot Search',
      salesCategory: 'Sales Category',
      visitData: 'Visit Data',
      visitTrend: 'Visit Trend',
      salesTrend: 'Sales Trend',
      userGrowth: 'User Growth',
      orderStatistics: 'Order Statistics',
      realTime: 'Real Time',
      systemInfo: 'System Info',
      version: 'Version',
      os: 'OS',
      browser: 'Browser'
    },
  
    // ============================================================
    // System Management
    // ============================================================
    system: {
      title: 'System',
      user: {
        title: 'User Management',
        username: 'Username',
        nickname: 'Nickname',
        realName: 'Real Name',
        email: 'Email',
        phone: 'Phone',
        gender: 'Gender',
        male: 'Male',
        female: 'Female',
        unknown: 'Unknown',
        password: 'Password',
        newPassword: 'New Password',
        confirmPassword: 'Confirm Password',
        oldPassword: 'Old Password',
        dept: 'Department',
        role: 'Role',
        status: 'Status',
        createUser: 'Add User',
        editUser: 'Edit User',
        userDetail: 'User Detail',
        resetPassword: 'Reset Password',
        resetPasswordConfirm: 'Are you sure to reset password? Password will be set to default.',
        resetPasswordSuccess: 'Password reset successfully',
        assignRole: 'Assign Role',
        assignRoleTitle: 'Assign role for {name}',
        importUser: 'Import User',
        exportUser: 'Export User',
        downloadTemplate: 'Download Template',
        deptTree: 'Department Tree',
        roleList: 'Role List',
        placeholder: {
          username: 'Please enter username',
          nickname: 'Please enter nickname',
          email: 'Please enter email',
          phone: 'Please enter phone',
          password: 'Please enter password',
          confirmPassword: 'Please confirm password',
          dept: 'Please select department',
          role: 'Please select role'
        },
        rules: {
          usernameRequired: 'Username is required',
          usernameLength: 'Username must be 2-20 characters',
          nicknameRequired: 'Nickname is required',
          passwordRequired: 'Password is required',
          passwordLength: 'Password must be 6-20 characters',
          confirmPasswordRequired: 'Confirm password is required',
          passwordNotMatch: 'Passwords do not match',
          emailFormat: 'Invalid email format',
          phoneFormat: 'Invalid phone number',
          roleRequired: 'Role is required'
        }
      },
      role: {
        title: 'Role Management',
        roleName: 'Role Name',
        roleKey: 'Role Key',
        roleSort: 'Sort',
        status: 'Status',
        createRole: 'Add Role',
        editRole: 'Edit Role',
        assignPermission: 'Assign Permission',
        assignPermissionTitle: 'Assign permission for {name}',
        dataScope: 'Data Scope',
        menuPermission: 'Menu Permission',
        permissionDesc: 'Permission Description',
        placeholder: {
          roleName: 'Please enter role name',
          roleKey: 'Please enter role key',
          roleSort: 'Please enter sort'
        },
        rules: {
          roleNameRequired: 'Role name is required',
          roleKeyRequired: 'Role key is required'
        }
      },
      menu: {
        title: 'Menu Management',
        menuName: 'Menu Name',
        parentMenu: 'Parent Menu',
        menuType: 'Menu Type',
        menuIcon: 'Icon',
        menuPath: 'Route Path',
        componentPath: 'Component Path',
        permission: 'Permission',
        isHidden: 'Hidden',
        isCache: 'Cache',
        isFrame: 'External Link',
        menuSort: 'Sort',
        selectIcon: 'Select Icon',
        parentMenuPlaceholder: 'Select parent menu (empty for top level)',
        iconPlaceholder: 'Click to select icon',
        types: {
          directory: 'Directory',
          menu: 'Menu',
          button: 'Button'
        },
        placeholder: {
          menuName: 'Please enter menu name',
          menuPath: 'Please enter route path',
          componentPath: 'Please enter component path',
          permission: 'Please enter permission'
        },
        rules: {
          menuNameRequired: 'Menu name is required',
          pathRequired: 'Route path is required',
          sortRequired: 'Sort is required'
        }
      },
      dept: {
        title: 'Department Management',
        deptName: 'Department Name',
        parentDept: 'Parent Department',
        deptSort: 'Sort',
        leader: 'Leader',
        phone: 'Phone',
        email: 'Email',
        status: 'Status',
        createDept: 'Add Department',
        editDept: 'Edit Department',
        parentDeptPlaceholder: 'Select parent department (empty for top level)',
        placeholder: {
          deptName: 'Please enter department name',
          leader: 'Please enter leader name',
          phone: 'Please enter phone',
          email: 'Please enter email'
        },
        rules: {
          deptNameRequired: 'Department name is required'
        }
      },
      dict: {
        title: 'Dictionary',
        dictType: 'Type',
        dictName: 'Name',
        dictCode: 'Code',
        dictValue: 'Value',
        dictSort: 'Sort',
        cssClass: 'CSS Class',
        isDefault: 'Default',
        createDictType: 'Add Dict Type',
        editDictType: 'Edit Dict Type',
        createDictData: 'Add Dict Data',
        editDictData: 'Edit Dict Data',
        dictData: 'Dict Data',
        placeholder: {
          dictName: 'Please enter dict name',
          dictType: 'Please enter dict type',
          dictLabel: 'Please enter dict label',
          dictValue: 'Please enter dict value'
        }
      },
      notice: {
        title: 'Notice',
        noticeTitle: 'Title',
        noticeType: 'Type',
        noticeContent: 'Content',
        publishStatus: 'Status',
        createNotice: 'Add Notice',
        editNotice: 'Edit Notice',
        publish: 'Publish',
        revoke: 'Revoke',
        published: 'Published',
        draft: 'Draft',
        revoked: 'Revoked',
        viewNotice: 'View Notice',
        types: {
          notice: 'Notice',
          announcement: 'Announcement',
          news: 'News'
        },
        placeholder: {
          noticeTitle: 'Please enter title',
          noticeContent: 'Please enter content'
        }
      },
      log: {
        title: 'Log Management',
        operationLog: 'Operation Log',
        loginLog: 'Login Log',
        operator: 'Operator',
        operationModule: 'Module',
        operationType: 'Type',
        operationContent: 'Content',
        requestMethod: 'Method',
        requestUrl: 'URL',
        requestParams: 'Params',
        responseResult: 'Response',
        ipAddress: 'IP Address',
        location: 'Location',
        browser: 'Browser',
        os: 'OS',
        loginTime: 'Login Time',
        executionTime: 'Duration',
        success: 'Success',
        fail: 'Fail',
        exportLog: 'Export Log',
        clearLog: 'Clear Log',
        clearLogConfirm: 'Are you sure to clear logs? This action cannot be undone.',
        detail: 'Log Detail',
        types: {
          query: 'Query',
          add: 'Add',
          update: 'Update',
          delete: 'Delete',
          export: 'Export',
          import: 'Import',
          upload: 'Upload',
          download: 'Download',
          login: 'Login',
          logout: 'Logout',
          other: 'Other'
        }
      }
    },
  
    // ============================================================
    // Content Management
    // ============================================================
    content: {
      title: 'Content',
      article: {
        title: 'Article Management',
        articleTitle: 'Title',
        category: 'Category',
        tags: 'Tags',
        author: 'Author',
        coverImage: 'Cover Image',
        summary: 'Summary',
        content: 'Content',
        topStatus: 'Top',
        commentStatus: 'Comment',
        viewCount: 'Views',
        likeCount: 'Likes',
        createArticle: 'Create Article',
        editArticle: 'Edit Article',
        publish: 'Publish',
        draft: 'Draft',
        preview: 'Preview',
        placeholder: {
          title: 'Please enter title',
          category: 'Please select category',
          tags: 'Please select tags',
          summary: 'Please enter summary',
          content: 'Please enter content'
        }
      },
      category: {
        title: 'Category',
        categoryName: 'Name',
        parentCategory: 'Parent',
        categoryDesc: 'Description',
        createCategory: 'Add Category',
        editCategory: 'Edit Category',
        placeholder: {
          categoryName: 'Please enter category name',
          categoryDesc: 'Please enter description'
        }
      },
      tags: {
        title: 'Tags',
        tagName: 'Tag Name',
        createTag: 'Add Tag',
        editTag: 'Edit Tag',
        placeholder: {
          tagName: 'Please enter tag name'
        }
      },
      comments: {
        title: 'Comments',
        content: 'Content',
        commentator: 'Commentator',
        articleTitle: 'Article',
        status: 'Status',
        pass: 'Approve',
        reject: 'Reject',
        reply: 'Reply',
        replyPlaceholder: 'Please enter reply content'
      }
    },
  
    // ============================================================
    // File Management
    // ============================================================
    file: {
      title: 'File Management',
      fileName: 'File Name',
      fileType: 'Type',
      fileSize: 'Size',
      filePath: 'Path',
      createFolder: 'New Folder',
      folderName: 'Folder Name',
      uploadFile: 'Upload File',
      uploadSuccess: 'File uploaded successfully',
      uploadFailed: 'File upload failed',
      deleteConfirm: 'Are you sure to delete this file?',
      previewNotSupported: 'Preview is not supported for this file type',
      maxSize: 'File size cannot exceed {size}MB',
      allowedTypes: 'Allowed types: {types}'
    },
  
    // ============================================================
    // Error Pages
    // ============================================================
    error: {
      page404: {
        title: '404',
        message: 'Sorry, the page you visited does not exist',
        tip: 'Please check the URL or click the button below to return to home',
        backHome: 'Back to Home'
      },
      page403: {
        title: '403',
        message: 'Sorry, you do not have permission to access this page',
        tip: 'Please contact the administrator for permission',
        backHome: 'Back to Home'
      },
      page500: {
        title: '500',
        message: 'Internal Server Error',
        tip: 'Please try again later or contact the administrator',
        backHome: 'Back to Home'
      }
    },
  
    // ============================================================
    // Result Pages
    // ============================================================
    result: {
      success: {
        title: 'Operation Successful',
        subtitle: 'Your operation has been completed successfully',
        description: 'System will redirect in {seconds} seconds, or click the button below',
        backToList: 'Back to List',
        continueEdit: 'Continue Edit'
      },
      fail: {
        title: 'Operation Failed',
        subtitle: 'Please check and try again',
        backToList: 'Back to List',
        retry: 'Retry'
      }
    },
  
    // ============================================================
    // Form Validation Messages
    // ============================================================
    validate: {
      required: '{field} is required',
      length: '{field} must be {min}-{max} characters',
      min: '{field} cannot be less than {min}',
      max: '{field} cannot be greater than {max}',
      email: 'Invalid email format',
      phone: 'Invalid phone number',
      url: 'Invalid URL',
      number: 'Please enter a number',
      integer: 'Please enter an integer',
      date: 'Invalid date format',
      idCard: 'Invalid ID card number'
    },
  
    // ============================================================
    // Time
    // ============================================================
    time: {
      just: 'Just now',
      minutesAgo: '{n} minutes ago',
      hoursAgo: '{n} hours ago',
      daysAgo: '{n} days ago',
      weeksAgo: '{n} weeks ago',
      monthsAgo: '{n} months ago',
      yearsAgo: '{n} years ago',
      today: 'Today',
      yesterday: 'Yesterday',
      tomorrow: 'Tomorrow',
      thisWeek: 'This Week',
      lastWeek: 'Last Week',
      thisMonth: 'This Month',
      lastMonth: 'Last Month'
    },
  
    // ============================================================
    // Shortcuts
    // ============================================================
    shortcut: {
      title: 'Shortcuts',
      search: 'Search',
      refresh: 'Refresh',
      closeCurrent: 'Close Current Tab',
      closeAll: 'Close All Tabs',
      toggleSidebar: 'Toggle Sidebar'
    }
  }