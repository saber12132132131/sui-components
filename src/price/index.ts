Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class', 'symbol-class', 'integer-class', 'decimal-class'],
  properties: {
    /** 金额（分） */
    value: { type: Number, value: 0 },
    /** 货币符号 */
    symbol: { type: String, value: '¥' },
    /** 是否显示货币符号 */
    showSymbol: { type: Boolean, value: true },
    /** 是否显示千分位分隔符 */
    thousands: { type: Boolean, value: false },
    /** 小数位数 */
    decimalLength: { type: Number, value: 2 },
    /** 金额颜色 */
    color: { type: String, value: '' },
    /** 金额字号(rpx) */
    fontSize: { type: Number, value: 36 },
    /** 货币符号字号(rpx) */
    symbolFontSize: { type: Number, value: 24 },
    /** 是否加粗 */
    bold: { type: Boolean, value: false },
    /** 删除线（原价） */
    lineThrough: { type: Boolean, value: false },
    customStyle: { type: String, value: '' }
  },
  data: {
    integerPart: '0',
    decimalPart: ''
  },
  observers: {
    'value, decimalLength, thousands'() {
      this.format()
    }
  },
  lifetimes: {
    attached() {
      this.format()
    }
  },
  methods: {
    format() {
      const { value, decimalLength, thousands } = this.data
      const raw = (value / 100).toFixed(decimalLength)
      const [int, dec] = raw.split('.')
      const integerPart = thousands ? int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : int
      this.setData({
        integerPart,
        decimalPart: dec ? '.' + dec : ''
      })
    }
  }
})
