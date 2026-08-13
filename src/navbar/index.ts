Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'title-class'],
  properties: {
    /** 标题 */
    title: { type: String, value: '' },
    /** 是否显示返回按钮 */
    showBack: { type: Boolean, value: true },
    /** 是否显示首页按钮 */
    showHome: { type: Boolean, value: false },
    /** 背景色 */
    background: { type: String, value: '' },
    /** 文字颜色 */
    color: { type: String, value: '' },
    /** 是否固定顶部 */
    fixed: { type: Boolean, value: true },
    /** 占位（fixed 时在页面顶部占位，避免内容被遮挡） */
    placeholder: { type: Boolean, value: true },
    /** 自定义状态栏高度(rpx)，默认自动获取 */
    statusBarHeight: { type: Number, value: 0 },
    /** 自定义导航栏高度(rpx) */
    navHeight: { type: Number, value: 88 },
    /** 是否沉浸式（背景延伸到状态栏） */
    immersive: { type: Boolean, value: false },
    /** 返回路径（空则 navigateBack） */
    backUrl: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    actualStatusBarHeight: 0,
    menuRect: null as null | { top: number; bottom: number; left: number; right: number; width: number; height: number }
  },
  lifetimes: {
    attached() {
      // 使用胶囊按钮计算导航栏高度（推荐做法）
      try {
        const menuRect = wx.getMenuButtonBoundingClientRect()
        this.setData({ menuRect })
      } catch (e) {
        // 低版本不支持
      }
    }
  },
  methods: {
    onBack() {
      const { backUrl } = this.data
      if (backUrl) {
        wx.navigateBack({ delta: 1 })
        if (backUrl === '/') {
          // 回到首页
          wx.reLaunch({ url: '/pages/index/index' })
          return
        }
        wx.navigateTo({ url: backUrl })
        return
      }
      const pages = getCurrentPages()
      if (pages.length > 1) {
        wx.navigateBack({ delta: 1 })
      } else {
        wx.reLaunch({ url: '/pages/index/index' })
      }
      this.triggerEvent('back')
    },
    onHome() {
      wx.reLaunch({ url: '/pages/index/index' })
      this.triggerEvent('home')
    }
  }
})
