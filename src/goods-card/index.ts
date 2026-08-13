Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 商品数据 {image, title, desc?, price(分), originPrice?(分), tag?, sold?, url?} */
    goods: { type: Object, value: {} as any },
    /** 是否横向布局（图左文右） */
    horizontal: { type: Boolean, value: true },
    /** 图片尺寸(rpx) */
    imageSize: { type: Number, value: 220 },
    /** 是否显示标签 */
    showTag: { type: Boolean, value: true },
    /** 是否显示划线原价 */
    showOriginPrice: { type: Boolean, value: true },
    /** 是否显示销量 */
    showSold: { type: Boolean, value: true },
    /** 标题行数（超出省略） */
    titleLines: { type: Number, value: 2 },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClick() {
      const { goods, goods: { url } } = this.data
      if (url) {
        wx.navigateTo({ url })
      }
      this.triggerEvent('click', { goods })
    },
    onCart() {
      this.triggerEvent('cart', { goods: this.data.goods })
    }
  }
})
