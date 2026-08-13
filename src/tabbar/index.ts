Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 标签页配置 [{pagePath, text, icon, activeIcon?}] */
    list: { type: Array, value: [] as any[] },
    /** 当前激活索引 */
    active: { type: Number, value: 0 },
    /** 激活颜色 */
    activeColor: { type: String, value: '' },
    /** 未激活颜色 */
    inactiveColor: { type: String, value: '' },
    /** 是否固定底部 */
    fixed: { type: Boolean, value: true },
    /** 占位高度（fixed 时） */
    placeholder: { type: Boolean, value: true },
    /** 是否显示红点 */
    dot: { type: Boolean, value: false },
    /** 徽标 */
    badge: { type: null, value: '' },
    /** 是否开启安全区适配 */
    safeAreaInsetBottom: { type: Boolean, value: true },
    /** 自定义背景色 */
    background: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      const item = this.data.list[index] as { pagePath?: string } | undefined
      if (!item) return
      if (item.pagePath) {
        wx.switchTab({ url: item.pagePath })
      }
      this.triggerEvent('change', index)
    }
  }
})
