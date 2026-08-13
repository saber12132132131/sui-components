Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 当前值 */
    value: { type: Number, value: 1 },
    /** 最小值 */
    min: { type: Number, value: 1 },
    /** 最大值 */
    max: { type: Number, value: 99 },
    /** 步长 */
    step: { type: Number, value: 1 },
    /** 是否允许输入 */
    integer: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    /** 禁用减少按钮（最小值时自动禁用） */
    disableMinus: { type: Boolean, value: false },
    /** 禁用增加按钮 */
    disablePlus: { type: Boolean, value: false },
    /** 主题色 */
    color: { type: String, value: '' },
    /** 输入框宽度(rpx) */
    inputWidth: { type: Number, value: 64 },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onMinus() {
      const { value, min, step, disabled, disableMinus } = this.data
      if (disabled || disableMinus || value <= min) return
      const next = Math.max(min, value - step)
      this.triggerEvent('change', next)
    },
    onPlus() {
      const { value, max, step, disabled, disablePlus } = this.data
      if (disabled || disablePlus || value >= max) return
      const next = Math.min(max, value + step)
      this.triggerEvent('change', next)
    },
    onInput(e: WechatMiniprogram.Input) {
      const raw = e.detail.value
      const parsed = this.data.integer ? parseInt(raw, 10) : parseFloat(raw)
      const next = isNaN(parsed) ? this.data.min : parsed
      this.triggerEvent('change', next)
    },
    onBlur() {
      const { value, min, max } = this.data
      let next = value
      if (next < min) next = min
      if (next > max) next = max
      this.triggerEvent('change', next)
    }
  }
})
