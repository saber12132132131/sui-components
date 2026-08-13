Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    checked: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    /** 加载中 */
    loading: { type: Boolean, value: false },
    /** 颜色 */
    color: { type: String, value: '' },
    /** 尺寸(rpx) */
    size: { type: Number, value: 56 },
    /** 是否使用原生 switch 样式（true 时忽略 size/color 之外的自定义） */
    native: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onNativeChange(e: WechatMiniprogram.SwitchChange) {
      if (this.data.disabled) return
      this.triggerEvent('change', e.detail.value)
    },
    onTap() {
      if (this.data.disabled || this.data.loading) return
      const checked = !this.data.checked
      this.triggerEvent('change', checked)
    }
  }
})
