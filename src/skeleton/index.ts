Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 是否显示骨架屏 */
    loading: { type: Boolean, value: true },
    /** 是否显示标题占位 */
    title: { type: Boolean, value: false },
    /** 是否显示头像占位 */
    avatar: { type: Boolean, value: false },
    /** 段落行数 */
    row: { type: Number, value: 0 },
    /** 段落宽度（数组或数字，rpx） */
    rowWidth: { type: null, value: '100%' },
    /** 动画 */
    animated: { type: Boolean, value: true },
    /** 骨架背景色 */
    skeletonColor: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  data: {
    rowList: [] as { width: string }[]
  },
  observers: {
    'row, rowWidth'() {
      this.updateRows()
    }
  },
  lifetimes: {
    attached() {
      this.updateRows()
    }
  },
  methods: {
    updateRows() {
      const { row, rowWidth } = this.data
      const widths = Array.isArray(rowWidth) ? rowWidth : [rowWidth]
      const rowList: { width: string }[] = []
      for (let i = 0; i < row; i++) {
        const w = widths[i % widths.length]
        rowList.push({ width: typeof w === 'number' ? `${w}rpx` : String(w) })
      }
      this.setData({ rowList })
    }
  }
})
