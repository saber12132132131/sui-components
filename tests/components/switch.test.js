/** 自动生成：switch 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-switch', () => {
  it('checked 状态 class', () => {
    const comp = render('switch', {"checked":true})
    expect(comp.querySelector(sel('.sui-switch')).dom.className).toContain('main--sui-switch--on')
  })
  it('点击切换触发 change', async () => {
    const comp = render('switch', {})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-switch'))
    expect(events.some((e) => e.name === 'change' && e.detail === true)).toBe(true)
  })
})
