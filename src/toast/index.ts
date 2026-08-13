Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否展示 */
    show: { type: Boolean, value: false },
    /** 提示文案 */
    message: { type: String, value: '' },
    /** 图标: success/error/warning/info/loading/''（纯文字） */
    type: { type: String, value: '' },
    /** 显示时长(ms)，0 表示不自动关闭 */
    duration: { type: Number, value: 2000 },
    /** 位置: middle/top/bottom */
    position: { type: String, value: 'middle' },
    /** 遮罩（防止穿透点击） */
    mask: { type: Boolean, value: false },
    /** 图标颜色 */
    color: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    timer: 0
  },
  observers: {
    show(v: boolean) {
      if (v) {
        this.startTimer()
      } else {
        this.clearTimer()
      }
    }
  },
  lifetimes: {
    detached() {
      this.clearTimer()
    }
  },
  methods: {
    startTimer() {
      this.clearTimer()
      const { duration } = this.data
      if (duration > 0) {
        this.data.timer = setTimeout(() => {
          this.triggerEvent('close')
        }, duration) as unknown as number
      }
    },
    clearTimer() {
      if (this.data.timer) {
        clearTimeout(this.data.timer)
        this.data.timer = 0
      }
    },
    onTap() {
      this.triggerEvent('click')
    },
    noop() {}
  }
})
