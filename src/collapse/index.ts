Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  relations: {
    '../collapse-item/index': {
      type: 'child',
      linked() {
        this.syncChildren()
      },
      unlinked() {
        this.syncChildren()
      }
    }
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 手风琴模式 */
    accordion: { type: Boolean, value: false },
    /** 当前展开的 panel 名称数组（accordion 时为字符串） */
    value: { type: null, value: [] },
    customStyle: { type: String, value: '' }
  },
  observers: {
    value() {
      this.syncChildren()
    }
  },
  methods: {
    syncChildren() {
      const children = this.getRelationNodes('../collapse-item/index') as unknown as {
        updateExpanded(value: unknown): void
      }[]
      children.forEach((child) => child.updateExpanded(this.data.value))
    },
    onToggle(e: WechatMiniprogram.CustomEvent) {
      const { name, disabled } = e.detail
      if (disabled) return
      const { value, accordion } = this.data
      let next: string | string[]
      if (accordion) {
        next = value === name ? '' : name
      } else {
        const list = Array.isArray(value) ? [...value] : []
        const idx = list.indexOf(name)
        if (idx >= 0) {
          list.splice(idx, 1)
        } else {
          list.push(name)
        }
        next = list
      }
      this.triggerEvent('change', next)
    }
  }
})
