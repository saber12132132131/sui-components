/** 自动生成：popup 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-popup', () => {
  it('show=true 渲染面板', () => {
    const comp = render('popup', {"show":true,"position":"bottom"})
    expect(comp.querySelector(sel('.sui-popup'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-popup')).dom.className).toContain('main--sui-popup--bottom')
  })
  it('关闭按钮触发 close', async () => {
    const comp = render('popup', {"show":true,"showClose":true})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-popup__close'))
    expect(events.some((e) => e.name === 'close')).toBe(true)
  })
})
