Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 操作项 [{name, subname?, color?, disabled?, loading?}] */
    actions: { type: Array, value: [] },
    /** 取消按钮文字（空则不显示） */
    cancelText: { type: String, value: '取消' },
    /** 标题 */
    title: { type: String, value: '' },
    /** 描述 */
    description: { type: String, value: '' },
    /** 是否圆角 */
    round: { type: Boolean, value: true },
    /** 点击遮罩关闭 */
    closeOnClickOverlay: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onSelect(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      const action = this.data.actions[index] as
        | { name?: string; subname?: string; color?: string; disabled?: boolean; loading?: boolean }
        | undefined
      if (!action || action.disabled || action.loading) return
      this.triggerEvent('select', { action, index })
      this.triggerEvent('close')
    },
    onCancel() {
      this.triggerEvent('cancel')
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
