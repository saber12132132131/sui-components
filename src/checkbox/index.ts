Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'label-class'],
  properties: {
    /** 当前是否选中 */
    checked: { type: Boolean, value: false },
    /** 值 */
    value: { type: null, value: '' },
    disabled: { type: Boolean, value: false },
    /** 主题色 */
    color: { type: String, value: '' },
    /** 图标尺寸(rpx) */
    iconSize: { type: Number, value: 40 },
    /** 形状: square/round */
    shape: { type: String, value: 'round' },
    /** 标签文字 */
    label: { type: String, value: '' },
    /** 标签位置: right/left */
    labelPosition: { type: String, value: 'right' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onTap() {
      if (this.data.disabled) return
      this.triggerEvent('change', !this.data.checked)
    }
  }
})
