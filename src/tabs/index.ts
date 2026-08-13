Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'nav-class', 'tab-class', 'tab-active-class'],
  properties: {
    /** 标签数据 [{title, disabled?}] */
    tabs: { type: Array, value: [] as any[] },
    /** 当前激活索引 */
    active: { type: Number, value: 0 },
    /** 主题色 */
    color: { type: String, value: '' },
    /** 未激活颜色 */
    inactiveColor: { type: String, value: '' },
    /** 是否显示底部横线 */
    line: { type: Boolean, value: true },
    /** 横线宽度(rpx) */
    lineWidth: { type: Number, value: 40 },
    /** 是否可滚动 */
    scrollable: { type: Boolean, value: false },
    /** 是否粘性布局 */
    sticky: { type: Boolean, value: false },
    /** 吸顶偏移(rpx) */
    offsetTop: { type: Number, value: 0 },
    /** 居中（不可滚动时） */
    centered: { type: Boolean, value: true },
    /** 切换动画时长(ms) */
    duration: { type: Number, value: 300 },
    customStyle: { type: String, value: '' }
  },
  data: {
    lineStyle: '',
    stickyClass: '',
    scrollLeft: 0
  },
  observers: {
    'active, color, lineWidth, centered, tabs'() {
      this.updateLine()
    }
  },
  lifetimes: {
    attached() {
      this.updateLine()
    }
  },
  methods: {
    updateLine() {
      const { active, color, lineWidth, tabs } = this.data
      const count = tabs.length || 1
      const percent = 100 / count
      this.setData({
        lineStyle: `width:${lineWidth}rpx;left:calc(${active * percent}% + ${(percent - lineWidth / 750 * 100)}%);background:${color || 'var(--sui-color-primary)'};`
      })
    },
    onTap(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      const tab = this.data.tabs[index] as { title?: string; disabled?: boolean } | undefined
      if (!tab || tab.disabled || index === this.data.active) return
      this.triggerEvent('change', index)
    },
    onScroll(e: WechatMiniprogram.ScrollViewScroll) {
      this.triggerEvent('scroll', e.detail)
    }
  }
})
