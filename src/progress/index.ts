Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 百分比 0-100 */
    percentage: { type: Number, value: 0 },
    /** 是否显示文字 */
    showText: { type: Boolean, value: true },
    /** 文字位置: inside/outside */
    textPosition: { type: String, value: 'inside' },
    /** 轨道颜色 */
    inactiveColor: { type: String, value: '' },
    /** 进度条颜色 */
    activeColor: { type: String, value: '' },
    /** 进度条高度(rpx) */
    strokeWidth: { type: Number, value: 16 },
    /** 是否圆角 */
    round: { type: Boolean, value: true },
    /** 是否显示百分比文字 */
    showPivot: { type: Boolean, value: true },
    /** 自定义文字 */
    pivotText: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    displayPercentage: 0
  },
  observers: {
    percentage(v: number) {
      this.setData({ displayPercentage: Math.min(100, Math.max(0, v)) })
    }
  },
  lifetimes: {
    attached() {
      this.setData({ displayPercentage: Math.min(100, Math.max(0, this.data.percentage)) })
    }
  },
  methods: {
    onClick() {
      this.triggerEvent('click')
    }
  }
})
