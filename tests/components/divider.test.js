/** 自动生成：divider 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-divider', () => {
  it('渲染线与文字', () => {
    const comp = render('divider', {"text":"中间"})
    expect(comp.querySelectorAll(sel('.sui-divider__line')).length).toBe(2)
    expect(comp.querySelector(sel('.sui-divider__text')).dom.textContent).toBe('中间')
  })
  it('dashed class', () => {
    const comp = render('divider', {"dashed":true})
    expect(comp.querySelector(sel('.sui-divider')).dom.className).toContain('main--sui-divider--dashed')
  })
})
