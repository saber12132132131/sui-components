Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'textarea-class'],
  properties: {
    value: { type: String, value: '' },
    placeholder: { type: String, value: '' },
    placeholderStyle: { type: String, value: '' },
    disabled: { type: Boolean, value: false },
    readonly: { type: Boolean, value: false },
    maxlength: { type: Number, value: 140 },
    /** 是否显示字数统计 */
    showCount: { type: Boolean, value: false },
    /** 是否自动增高 */
    autoHeight: { type: Boolean, value: false },
    /** 行数 */
    rows: { type: Number, value: 4 },
    /** 边框模式 */
    border: { type: Boolean, value: true },
    /** 左下角提示文字 */
    tips: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onInput(e: WechatMiniprogram.TextareaInput) {
      this.triggerEvent('input', e.detail.value)
    },
    onFocus(e: WechatMiniprogram.TextareaInput) {
      this.triggerEvent('focus', e.detail)
    },
    onBlur(e: WechatMiniprogram.TextareaInput) {
      this.triggerEvent('blur', e.detail)
    },
    onConfirm(e: WechatMiniprogram.TextareaInput) {
      this.triggerEvent('confirm', e.detail.value)
    }
  }
})
