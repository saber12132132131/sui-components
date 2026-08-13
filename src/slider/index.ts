Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 当前值(百分比 0-100) */
    value: { type: Number, value: 0 },
    min: { type: Number, value: 0 },
    max: { type: Number, value: 100 },
    step: { type: Number, value: 1 },
    disabled: { type: Boolean, value: false },
    /** 轨道颜色 */
    inactiveColor: { type: String, value: '' },
    /** 已选中颜色 */
    activeColor: { type: String, value: '' },
    /** 滑块尺寸(rpx) */
    blockSize: { type: Number, value: 48 },
    /** 显示刻度 */
    showStops: { type: Boolean, value: false },
    /** 是否显示当前值气泡 */
    showValue: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  data: {
    dragValue: 0,
    stops: [] as number[]
  },
  observers: {
    value(v: number) {
      this.setData({ dragValue: v })
    },
    'min, max, step, showStops'() {
      this.updateStops()
    }
  },
  lifetimes: {
    attached() {
      this.setData({ dragValue: this.data.value })
      this.updateStops()
    }
  },
  methods: {
    updateStops() {
      const { min, max, step, showStops } = this.data
      if (!showStops) {
        this.setData({ stops: [] })
        return
      }
      const stops: number[] = []
      for (let v = min; v <= max; v += step) {
        stops.push(((v - min) / (max - min)) * 100)
      }
      this.setData({ stops })
    },
    onChanging(e: WechatMiniprogram.SliderChange) {
      const v = e.detail.value
      this.setData({ dragValue: v })
      this.triggerEvent('changing', v)
    },
    onChange(e: WechatMiniprogram.SliderChange) {
      this.triggerEvent('change', e.detail.value)
    }
  }
})
