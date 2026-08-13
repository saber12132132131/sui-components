/** 自动生成：rate 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-rate', () => {
  it('渲染星数', () => {
    const comp = render('rate', {"value":3,"count":5})
    expect(comp.querySelectorAll(sel('.sui-rate__item')).length).toBe(5)
  })
  it('点击触发 change', async () => {
    const comp = render('rate', {"count":5})
    const events = collectEvents(comp)
    const items = comp.querySelectorAll(sel('.sui-rate__item'))
    items[2].dispatchEvent('tap', { currentTarget: { dataset: { index: 2 } } })
    await new Promise((r) => setTimeout(r, 10))
    expect(events.some((e) => e.name === 'change' && e.detail === 3)).toBe(true)
  })
})
