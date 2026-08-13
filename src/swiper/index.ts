Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 轮播数据 [{image, url?, title?}] 或任意对象数组 */
    list: { type: Array, value: [] },
    /** 是否自动播放 */
    autoplay: { type: Boolean, value: true },
    /** 自动播放间隔(ms) */
    interval: { type: Number, value: 4000 },
    /** 动画时长(ms) */
    duration: { type: Number, value: 500 },
    /** 循环播放 */
    circular: { type: Boolean, value: true },
    /** 指示点样式: dots/dots-bar */
    indicator: { type: String, value: 'dots' },
    /** 指示点颜色 */
    indicatorColor: { type: String, value: '' },
    /** 指示点激活颜色 */
    indicatorActiveColor: { type: String, value: '' },
    /** 高度(rpx) */
    height: { type: Number, value: 320 },
    /** 是否显示图片标题 */
    showTitle: { type: Boolean, value: false },
    /** 图片模式 */
    mode: { type: String, value: 'aspectFill' },
    customStyle: { type: String, value: '' }
  },
  data: {
    current: 0
  },
  methods: {
    onChange(e: WechatMiniprogram.SwiperChange) {
      this.setData({ current: e.detail.current })
      this.triggerEvent('change', e.detail.current)
    },
    onClick(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      const item = this.data.list[index]
      this.triggerEvent('click', { item, index })
    }
  }
})
