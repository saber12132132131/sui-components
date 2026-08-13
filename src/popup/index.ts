Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 位置: center/left/right/top/bottom */
    position: { type: String, value: 'center' },
    /** 圆角 */
    round: { type: Boolean, value: false },
    /** 是否显示关闭图标 */
    showClose: { type: Boolean, value: false },
    /** 点击遮罩关闭 */
    closeOnClickOverlay: { type: Boolean, value: true },
    /** z-index */
    zIndex: { type: Number, value: 1000 },
    /** 过渡时长(ms) */
    duration: { type: Number, value: 300 },
    /** 是否锁定滚动 */
    lockScroll: { type: Boolean, value: true },
    /** 是否全屏 */
    fullScreen: { type: Boolean, value: false },
    /** 顶部安全距离 */
    safeAreaInsetTop: { type: Boolean, value: false },
    /** 底部安全距离 */
    safeAreaInsetBottom: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClose() {
      this.triggerEvent('close')
    },
    onOverlayClose() {
      if (this.data.closeOnClickOverlay) {
        this.triggerEvent('close')
      }
    },
    onOpen() {
      this.triggerEvent('open')
    },
    noop() {}
  }
})
