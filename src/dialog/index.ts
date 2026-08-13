Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 标题 */
    title: { type: String, value: '' },
    /** 内容 */
    content: { type: String, value: '' },
    /** 确认按钮文字 */
    confirmText: { type: String, value: '确认' },
    /** 取消按钮文字（空则不显示取消） */
    cancelText: { type: String, value: '' },
    /** 是否显示关闭图标 */
    showClose: { type: Boolean, value: false },
    /** 确认按钮类型 */
    confirmType: { type: String, value: 'primary' },
    /** 点击遮罩关闭 */
    closeOnClickOverlay: { type: Boolean, value: true },
    /** 圆角 */
    round: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onConfirm() {
      this.triggerEvent('confirm')
    },
    onCancel() {
      this.triggerEvent('cancel')
    },
    onClose() {
      this.triggerEvent('close')
    },
    onOverlayClose() {
      if (this.data.closeOnClickOverlay) {
        this.triggerEvent('close')
      }
    },
    noop() {}
  }
})
