Component({
  options: {
    styleIsolation: 'apply-shared',
    multipleSlots: true
  },
  relations: {
    '../collapse/index': {
      type: 'parent'
    }
  },
  externalClasses: ['custom-class', 'title-class'],
  properties: {
    /** 面板名称（唯一） */
    name: { type: null, value: '' },
    /** 标题 */
    title: { type: String, value: '' },
    /** 是否禁用 */
    disabled: { type: Boolean, value: false },
    /** 标题左侧图标 */
    icon: { type: String, value: '' },
    /** 是否显示箭头 */
    arrow: { type: Boolean, value: true },
    customStyle: { type: String, value: '' }
  },
  data: {
    expanded: false,
    isAccordion: false
  },
  lifetimes: {
    attached() {
      const parent = this.getRelationNodes('../collapse/index')[0] as unknown as
        | { data: { accordion: boolean; value: unknown } }
        | undefined
      if (parent) {
        const p = parent as unknown as { data: { accordion: boolean; value: unknown } }
        this.setData({
          isAccordion: p.data.accordion,
          expanded: this.isExpanded(p.data.value)
        })
      }
    }
  },
  methods: {
    isExpanded(value: unknown): boolean {
      const { name, isAccordion } = this.data
      if (isAccordion) {
        return value === name
      }
      return Array.isArray(value) && value.includes(name)
    },
    updateExpanded(value: unknown) {
      this.setData({ expanded: this.isExpanded(value) })
    },
    onToggle() {
      if (this.data.disabled) return
      this.triggerEvent('toggle', {
        name: this.data.name,
        disabled: this.data.disabled
      })
    }
  }
})
