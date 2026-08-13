Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'label-class'],
  properties: {
    /** 单选值 */
    value: { type: null, value: '' },
    /** 当前选中值 */
    checked: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    /** 主题色 */
    color: { type: String, value: '' },
    /** 图标尺寸(rpx) */
    iconSize: { type: Number, value: 40 },
    /** 标签文字 */
    label: { type: String, value: '' },
    /** 标签位置: right/left */
    labelPosition: { type: String, value: 'right' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onTap() {
      if (this.data.disabled) return
      this.triggerEvent('change', this.data.value)
    }
  }
})
