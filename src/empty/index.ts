Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 描述文案 */
    description: { type: String, value: '' },
    /** 图片地址 */
    image: { type: String, value: '' },
    /** 图片尺寸(rpx) */
    imageSize: { type: Number, value: 160 },
    /** 图标名（无图片时） */
    icon: { type: String, value: '' },
    /** 图标颜色 */
    iconColor: { type: String, value: '' },
    /** 是否显示操作按钮 */
    showButton: { type: Boolean, value: false },
    /** 按钮文字 */
    buttonText: { type: String, value: '重新加载' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onButton() {
      this.triggerEvent('button')
    }
  }
})
