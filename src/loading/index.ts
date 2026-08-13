Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 文案 */
    text: { type: String, value: '' },
    /** 遮罩（点击不穿透） */
    mask: { type: Boolean, value: true },
    /** 主题色 */
    color: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    noop() {}
  }
})
