Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 目标时间戳(ms) */
    timestamp: { type: Number, value: 0 },
    /** 是否自动开始 */
    autoStart: { type: Boolean, value: true },
    /** 分隔符 */
    separator: { type: String, value: ':' },
    /** 是否显示天数 */
    showDays: { type: Boolean, value: false },
    /** 天数文字 */
    dayText: { type: String, value: '天' },
    /** 文字颜色 */
    color: { type: String, value: '' },
    /** 数字背景色 */
    background: { type: String, value: '' },
    /** 数字圆角 */
    round: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  data: {
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
    timer: 0
  },
  observers: {
    'timestamp, autoStart'() {
      this.reset()
    }
  },
  lifetimes: {
    attached() {
      this.reset()
    },
    detached() {
      this.stop()
    }
  },
  methods: {
    reset() {
      this.stop()
      if (this.data.autoStart) {
        this.start()
      }
    },
    start() {
      this.tick()
      this.data.timer = setInterval(() => this.tick(), 1000) as unknown as number
    },
    stop() {
      if (this.data.timer) {
        clearInterval(this.data.timer)
        this.data.timer = 0
      }
    },
    tick() {
      const { timestamp } = this.data
      const remain = Math.max(0, timestamp - Date.now())
      const total = Math.floor(remain / 1000)
      const days = Math.floor(total / 86400)
      const hours = Math.floor((total % 86400) / 3600)
      const minutes = Math.floor((total % 3600) / 60)
      const seconds = total % 60
      const pad = (n: number) => String(n).padStart(2, '0')
      this.setData({
        days: pad(days),
        hours: pad(hours),
        minutes: pad(minutes),
        seconds: pad(seconds)
      })
      if (remain <= 0) {
        this.stop()
        this.triggerEvent('finish')
      }
    }
  }
})
