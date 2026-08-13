Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 徽标内容（数字或文本） */
    content: { type: null, value: '' },
    /** 数字上限，超出显示 max+ */
    max: { type: Number, value: 99 },
    /** 圆点模式 */
    dot: { type: Boolean, value: false },
    /** 是否展示（content 为空时隐藏） */
    show: { type: Boolean, value: true },
    /** 自定义背景色 */
    color: { type: String, value: '' },
    /** 位置偏移，如 "5" / "-5 5" */
    offset: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    displayContent: ''
  },
  observers: {
    'content, max, dot, show'() {
      this.update()
    }
  },
  lifetimes: {
    attached() {
      this.update()
    }
  },
  methods: {
    update() {
      const { content, max, dot, show } = this.data
      if (!show || (!dot && (content === '' || content === null || content === undefined))) {
        this.setData({ displayContent: '' })
        return
      }
      let displayContent = content
      if (typeof content === 'number' && max > 0 && content > max) {
        displayContent = `${max}+`
      }
      this.setData({ displayContent: String(displayContent) })
    }
  }
})
