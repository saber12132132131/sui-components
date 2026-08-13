Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 触发滚动的页面滚动距离(px) */
    threshold: { type: Number, value: 200 },
    /** 位置: right/bottom 偏移 */
    right: { type: Number, value: 32 },
    bottom: { type: Number, value: 160 },
    /** 图标 */
    icon: { type: String, value: 'arrow-up' },
    /** 主题色 */
    color: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onBackTop() {
      wx.pageScrollTo({ scrollTop: 0, duration: 300 })
      this.triggerEvent('click')
    }
  }
})
