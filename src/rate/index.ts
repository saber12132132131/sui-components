Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 当前分值 */
    value: { type: Number, value: 0 },
    /** 总数 */
    count: { type: Number, value: 5 },
    /** 是否只读 */
    readonly: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    /** 图标尺寸(rpx) */
    size: { type: Number, value: 40 },
    /** 未选中颜色 */
    voidColor: { type: String, value: '' },
    /** 选中颜色 */
    activeColor: { type: String, value: '' },
    /** 是否允许半星 */
    allowHalf: { type: Boolean, value: false },
    /** 显示文字 */
    showText: { type: Boolean, value: false },
    /** 自定义文字 */
    text: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    stars: [] as number[]
  },
  observers: {
    count(c: number) {
      const stars: number[] = []
      for (let i = 0; i < c; i++) stars.push(i)
      this.setData({ stars })
    }
  },
  lifetimes: {
    attached() {
      const stars: number[] = []
      for (let i = 0; i < this.data.count; i++) stars.push(i)
      this.setData({ stars })
    }
  },
  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.readonly || this.data.disabled) return
      const { index, half } = e.currentTarget.dataset
      let score = Number(index) + 1
      if (this.data.allowHalf && half) {
        score -= 0.5
      }
      this.triggerEvent('change', score)
    },
    onTouchMove(e: WechatMiniprogram.TouchEvent) {
      if (this.data.readonly || this.data.disabled) return
      // 简化：不做滑动评分
    }
  }
})
