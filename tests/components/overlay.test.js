/** 自动生成：overlay 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-overlay', () => {
  it('show=false 不渲染', () => {
    const comp = render('overlay', {"show":false})
    expect(comp.querySelector(sel('.sui-overlay'))).toBeFalsy()
  })
  it('show=true 渲染并关闭', async () => {
    const comp = render('overlay', {"show":true})
    expect(comp.querySelector(sel('.sui-overlay'))).toBeTruthy()
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-overlay'))
    expect(events.some((e) => e.name === 'close')).toBe(true)
  })
})
