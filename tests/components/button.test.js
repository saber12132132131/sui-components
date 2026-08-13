/** 自动生成：button 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-button', () => {
  it('渲染默认按钮', () => {
    const comp = render('button', {})
    expect(comp.querySelector(sel('.sui-btn'))).toBeTruthy()
  })
  it('类型/尺寸/形状 class', () => {
    const comp = render('button', {"type":"primary","size":"small","round":true})
    const cls = comp.querySelector(sel('.sui-btn')).dom.className
    expect(cls).toContain('main--sui-btn--primary')
    expect(cls).toContain('main--sui-btn--small')
    expect(cls).toContain('main--sui-btn--round')
  })
  it('点击触发 click，disabled 不触发', async () => {
    const comp = render('button', {})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-btn'))
    expect(events.some((e) => e.name === 'click')).toBe(true)
    const c2 = render('button', { disabled: true })
    const events2 = collectEvents(c2)
    await tap(c2, sel('.sui-btn'))
    expect(events2.some((e) => e.name === 'click')).toBe(false)
  })
})
