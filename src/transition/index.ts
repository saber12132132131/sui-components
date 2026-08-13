Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 过渡动画名: fade/slide-up/slide-down/slide-left/slide-right/zoom */
    name: { type: String, value: 'fade' },
    /** 过渡时长(ms) */
    duration: { type: Number, value: 300 },
    /** 延迟展示(ms) */
    delay: { type: Number, value: 0 },
    /** 自定义样式 */
    customStyle: { type: String, value: '' }
  },
  data: {
    visible: false,
    animClass: '',
    animStyle: ''
  },
  observers: {
    show(value: boolean) {
      if (value) {
        this.enter()
      } else {
        this.leave()
      }
    }
  },
  lifetimes: {
    attached() {
      if (this.data.show) {
        this.setData({ visible: true })
      }
    }
  },
  methods: {
    enter() {
      const { name, duration, delay } = this.data
      this.setData({
        visible: true,
        animClass: `sui-transition sui-transition--${name}-enter`,
        animStyle: `transition-duration:${duration}ms;transition-delay:${delay}ms;`
      })
      // 下一帧加 active 触发过渡
      setTimeout(() => {
        this.setData({ animClass: `sui-transition sui-transition--${name}-enter sui-transition--active` })
      }, 20)
    },
    leave() {
      const { name, duration } = this.data
      this.setData({
        animClass: `sui-transition sui-transition--${name}-leave sui-transition--active`,
        animStyle: `transition-duration:${duration}ms;`
      })
      setTimeout(() => {
        this.setData({ visible: false })
      }, duration + 50)
    },
    onTransitionEnd() {
      this.triggerEvent('transition-end', { show: this.data.visible })
    }
  }
})
