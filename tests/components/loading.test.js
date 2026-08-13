/** 自动生成：loading 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-loading', () => {
  it('show=true 渲染', () => {
    const comp = render('loading', {"show":true,"text":"加载中"})
    expect(comp.querySelector(sel('.sui-loading'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-loading__text')).dom.textContent).toBe('加载中')
  })
})
