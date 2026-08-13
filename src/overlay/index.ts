Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 遮罩透明度 */
    opacity: { type: Number, value: 0.5 },
    /** 背景色 */
    backgroundColor: { type: String, value: '' },
    /** z-index */
    zIndex: { type: Number, value: 1000 },
    /** 过渡时长(ms) */
    duration: { type: Number, value: 300 },
    /** 锁定滚动（模态遮罩默认锁定页面滚动） */
    lockScroll: { type: Boolean, value: true },
    /** 点击遮罩关闭（触发 close） */
    closeOnClick: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClick() {
      if (this.data.closeOnClick) {
        this.triggerEvent('close')
      }
      this.triggerEvent('click')
    },
    noop() {}
  }
})
