Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'input-class'],
  properties: {
    /** 输入值 */
    value: { type: String, value: '' },
    type: { type: String, value: 'text' },
    password: { type: Boolean, value: false },
    placeholder: { type: String, value: '' },
    placeholderStyle: { type: String, value: '' },
    placeholderClass: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
    readonly: { type: Boolean, value: false },
    maxlength: { type: Number, value: 140 },
    /** 是否显示清除按钮 */
    clearable: { type: Boolean, value: false },
    /** 自动聚焦 */
    focus: { type: Boolean, value: false },
    /** 确认按钮文字 */
    confirmType: { type: String, value: 'done' },
    /** 边框模式 */
    border: { type: Boolean, value: true },
    /** 左侧图标 */
    icon: { type: String, value: '' },
    /** 左侧文字 */
    label: { type: String, value: '' },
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
      this.triggerEvent('confirm', e.detail.value)
    },
    onClear() {
      this.triggerEvent('input', '')
      this.triggerEvent('change', '')
      this.triggerEvent('clear')
    }
  }
})
