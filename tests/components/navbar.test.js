/** 自动生成：navbar 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-navbar', () => {
  it('渲染标题与返回', () => {
    const comp = render('navbar', {"title":"详情页","showBack":true})
    expect(comp.querySelector(sel('.sui-navbar__title')).dom.textContent).toBe('详情页')
    expect(comp.querySelector(sel('.sui-navbar__btn'))).toBeTruthy()
  })
})
