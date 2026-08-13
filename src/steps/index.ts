Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 步骤数据 [{text, desc?, icon?}] */
    steps: { type: Array, value: [] },
    /** 当前激活步骤索引 */
    active: { type: Number, value: 0 },
    /** 方向: horizontal/vertical */
    direction: { type: String, value: 'horizontal' },
    /** 激活颜色 */
    activeColor: { type: String, value: '' },
    /** 未激活颜色 */
    inactiveColor: { type: String, value: '' },
    /** 激活图标（默认数字） */
    activeIcon: { type: String, value: '' },
    /** 完成图标 */
    finishIcon: { type: String, value: '' },
    /** 是否显示连接线 */
    line: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClick(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      this.triggerEvent('click', index)
    }
  }
})
