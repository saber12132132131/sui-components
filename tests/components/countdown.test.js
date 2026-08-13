/** 自动生成：countdown 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-countdown', () => {
  it('计算倒计时数值', () => {
    const comp = render('countdown', {})
    const c2 = render('countdown', { timestamp: Date.now() + 3723000, showDays: true })
    const d = c2.instance.data
    expect(d.hours).toBe('01')
    expect(d.minutes).toBe('02')
    expect(d.seconds).toMatch(/^0[23]$/)
  })
})
