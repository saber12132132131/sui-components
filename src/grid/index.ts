Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 列数 */
    columnNum: { type: Number, value: 4 },
    /** 宫格数据 [{icon, text, url?}] */
    list: { type: Array, value: [] as any[] },
    /** 是否显示边框 */
    border: { type: Boolean, value: true },
    /** 是否固定为方形 */
    square: { type: Boolean, value: true },
    /** 间距(rpx) */
    gutter: { type: Number, value: 0 },
    /** 图标尺寸(rpx) */
    iconSize: { type: Number, value: 56 },
    /** 图标颜色 */
    iconColor: { type: String, value: '' },
    /** 文字颜色 */
    textColor: { type: String, value: '' },
    /** 是否显示文字 */
    showText: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  data: {
    gridStyle: ''
  },
  observers: {
    'columnNum, gutter'() {
      this.updateStyle()
    }
  },
  lifetimes: {
    attached() {
      this.updateStyle()
    }
  },
  methods: {
    updateStyle() {
      const { columnNum, gutter } = this.data
      const width = 100 / columnNum
      this.setData({
        gridStyle: `width:${width}%;padding:${gutter}rpx;`
      })
    },
    onClick(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      const item = this.data.list[index] as { icon?: string; text?: string; url?: string } | undefined
      this.triggerEvent('click', { item, index })
      if (item && item.url) {
        wx.navigateTo({ url: item.url })
      }
    }
  }
})
