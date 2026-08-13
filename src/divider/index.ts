Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 分割线文案 */
    text: { type: String, value: '' },
    /** 虚线 */
    dashed: { type: Boolean, value: false },
    /** 细线（hairline） */
    hairline: { type: Boolean, value: false },
    /** 文案位置: left/center/right */
    contentPosition: { type: String, value: 'center' },
    /** 自定义颜色 */
    color: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    textStyle: ''
  },
  observers: {
    color() {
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
      const { color } = this.data
      this.setData({
        textStyle: color ? `color:${color};` : ''
      })
    }
  }
})
