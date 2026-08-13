Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否吸顶 */
    sticky: { type: Boolean, value: true },
    /** 吸顶偏移(rpx) */
    offsetTop: { type: Number, value: 0 },
    zIndex: { type: Number, value: 99 },
    customStyle: { type: String, value: '' }
  },
  data: {
    wrapStyle: '',
    contentStyle: ''
  },
  observers: {
    'sticky, offsetTop, zIndex'() {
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
      const { sticky, offsetTop, zIndex } = this.data
      if (!sticky) {
        this.setData({ wrapStyle: '', contentStyle: '' })
        return
      }
      this.setData({
        contentStyle: `position:sticky;top:${offsetTop}rpx;z-index:${zIndex};`
      })
    }
  }
})
