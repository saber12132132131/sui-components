Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 头像图片地址 */
    src: { type: String, value: '' },
    /** 尺寸（rpx） */
    size: { type: Number, value: 80 },
    /** 圆形 */
    round: { type: Boolean, value: false },
    /** 名称（无图时取首字占位） */
    name: { type: String, value: '' },
    /** 占位背景色 */
    bgColor: { type: String, value: '#c0c4cc' },
    /** 占位文字颜色 */
    color: { type: String, value: '#ffffff' },
    /** 图片裁剪模式 */
    mode: { type: String, value: 'aspectFill' },
    customStyle: { type: String, value: '' }
  },
  data: {
    loadFailed: false
  },
  observers: {
    src() {
      this.setData({ loadFailed: false })
    }
  },
  methods: {
    onError() {
      this.setData({ loadFailed: true })
      this.triggerEvent('error')
    },
    onClick() {
      this.triggerEvent('click')
    }
  }
})
