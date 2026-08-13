Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 通知内容 */
    text: { type: String, value: '' },
    /** 是否可关闭 */
    closable: { type: Boolean, value: false },
    /** 左侧图标 */
    icon: { type: String, value: '' },
    /** 是否换行 */
    wrapable: { type: Boolean, value: false },
    /** 类型: default/info/success/warning/danger */
    type: { type: String, value: 'default' },
    /** 滚动速度(px/s) */
    speed: { type: Number, value: 80 },
    /** 是否滚动 */
    scrollable: { type: Boolean, value: true },
    /** 背景色 */
    background: { type: String, value: '' },
    /** 文字颜色 */
    color: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    visible: true,
    scrollText: ''
  },
  observers: {
    text(t: string) {
      // 文本拼接用于无缝滚动
      this.setData({ scrollText: t + ' ' + t })
    }
  },
  lifetimes: {
    attached() {
      this.setData({ scrollText: this.data.text + ' ' + this.data.text })
    }
  },
  methods: {
    onClose() {
      this.setData({ visible: false })
      this.triggerEvent('close')
    },
    onClick() {
      this.triggerEvent('click')
    }
  }
})
