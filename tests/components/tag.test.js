/** 自动生成：tag 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-tag', () => {
  it('类型与文本', () => {
    const comp = render('tag', {"type":"success","text":"已发货"})
    expect(comp.querySelector(sel('.sui-tag')).dom.className).toContain('main--sui-tag--success')
    expect(comp.querySelector(sel('.sui-tag')).dom.textContent).toContain('已发货')
  })
  it('关闭触发 close', async () => {
    const comp = render('tag', {"text":"x","closable":true})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-tag__close'))
    expect(events.some((e) => e.name === 'close')).toBe(true)
  })
})
