/** 自动生成：price 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-price', () => {
  it('分转元显示', () => {
    const comp = render('price', {"value":1999})
    expect(comp.instance.data.integerPart).toBe('19')
    expect(comp.instance.data.decimalPart).toBe('.99')
  })
  it('千分位', () => {
    const comp = render('price', {"value":1234567,"thousands":true})
    expect(comp.instance.data.integerPart).toBe('12,345')
  })
})
