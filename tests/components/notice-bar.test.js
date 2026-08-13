/** 自动生成：notice-bar 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-notice-bar', () => {
  it('渲染通知文本', () => {
    const comp = render('notice-bar', {"text":"系统维护通知"})
    expect(comp.querySelector(sel('.sui-notice-bar'))).toBeTruthy()
  })
  it('关闭触发 close', async () => {
    const comp = render('notice-bar', {"text":"x","closable":true})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-notice-bar__close'))
    expect(events.some((e) => e.name === 'close')).toBe(true)
  })
})
