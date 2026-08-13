Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'field-class'],
  properties: {
    value: { type: String, value: '' },
    placeholder: { type: String, value: '搜索' },
    disabled: { type: Boolean, value: false },
    /** 自动聚焦 */
    focus: { type: Boolean, value: false },
    /** 显示清除按钮 */
    clearable: { type: Boolean, value: true },
    /** 显示右侧操作按钮 */
    showAction: { type: Boolean, value: false },
    /** 操作按钮文字 */
    actionText: { type: String, value: '搜索' },
    /** 背景色 */
    background: { type: String, value: '' },
    /** 输入框圆角(rpx) */
    shape: { type: String, value: 'round' },
    /** 输入框左右边距(rpx) */
    padding: { type: Number, value: 24 },
    /** 最大长度 */
    maxlength: { type: Number, value: -1 },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onInput(e: WechatMiniprogram.Input) {
      this.triggerEvent('input', e.detail.value)
    },
    onChange(e: WechatMiniprogram.Input) {
      this.triggerEvent('change', e.detail.value)
    },
    onFocus(e: WechatMiniprogram.Input) {
      this.triggerEvent('focus', e.detail)
    },
    onBlur(e: WechatMiniprogram.Input) {
      this.triggerEvent('blur', e.detail)
    },
    onConfirm(e: WechatMiniprogram.Input) {
      this.triggerEvent('search', e.detail.value)
      this.triggerEvent('confirm', e.detail.value)
    },
    onClear() {
      this.triggerEvent('input', '')
      this.triggerEvent('change', '')
      this.triggerEvent('clear')
    },
    onAction() {
      this.triggerEvent('search', this.data.value)
      this.triggerEvent('action', this.data.value)
    },
    onTapField() {
      this.triggerEvent('tap-field')
    }
  }
})
