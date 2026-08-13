/** 自动生成：stepper 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-stepper', () => {
  it('加号触发 change', async () => {
    const comp = render('stepper', {"value":1})
    const events = collectEvents(comp)
    const btns = comp.querySelectorAll('.sui-stepper__btn')
    btns[1].dispatchEvent('tap')
    await new Promise((r) => setTimeout(r, 10))
    expect(events.some((e) => e.name === 'change' && e.detail === 2)).toBe(true)
  })
  it('最小值边界', async () => {
    const comp = render('stepper', {"value":1,"min":1})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-stepper__btn'))
    expect(events.some((e) => e.name === 'change')).toBe(false)
  })
})
