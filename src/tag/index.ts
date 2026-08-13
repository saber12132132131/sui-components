Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 类型: default/primary/success/warning/danger */
    type: { type: String, value: 'default' },
    /** 标签文本 */
    text: { type: String, value: '' },
    /** 朴素（透明底） */
    plain: { type: Boolean, value: false },
    /** 圆角胶囊 */
    round: { type: Boolean, value: false },
    /** 关闭态（显示关闭按钮） */
    closable: { type: Boolean, value: false },
    /** 自定义背景色 */
    color: { type: String, value: '' },
    /** 尺寸: normal/medium */
    size: { type: String, value: 'normal' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClose() {
      this.triggerEvent('close')
    }
  }
})
