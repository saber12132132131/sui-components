Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 时间线数据 [{title, desc?, time?, icon?, color?}] */
    items: { type: Array, value: [] },
    /** 节点颜色 */
    color: { type: String, value: '' },
    /** 是否反转（最新的在上面） */
    reverse: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onClick(e: WechatMiniprogram.TouchEvent) {
      const { index } = e.currentTarget.dataset
      this.triggerEvent('click', { item: this.data.items[index], index })
    }
  }
})
