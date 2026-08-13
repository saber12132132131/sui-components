Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'title-class', 'value-class', 'label-class'],
  properties: {
    /** 标题 */
    title: { type: String, value: '' },
    /** 描述 */
    label: { type: String, value: '' },
    /** 右侧值 */
    value: { type: String, value: '' },
    /** 左侧图标名（sui-icon） */
    icon: { type: String, value: '' },
    /** 图标颜色 */
    iconColor: { type: String, value: '' },
    /** 是否显示箭头 */
    isLink: { type: Boolean, value: false },
    /** 箭头方向 */
    arrowDirection: { type: String, value: 'right' },
    /** 跳转链接 */
    url: { type: String, value: '' },
    /** 底部边框 */
    border: { type: Boolean, value: true },
    /** 是否居中 */
    center: { type: Boolean, value: false },
    /** 尺寸: normal/large */
    size: { type: String, value: 'normal' },
    /** 点击反馈 */
    clickable: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClick() {
      const { url } = this.data
      if (url) {
        wx.navigateTo({ url })
      }
      this.triggerEvent('click')
    }
  }
})
