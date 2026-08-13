/** 自动生成：grid 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-grid', () => {
  it('渲染宫格项', () => {
    const comp = render('grid', {"list":[{"icon":"home","text":"首页"},{"icon":"user","text":"我的"}]})
    expect(comp.querySelectorAll(sel('.sui-grid__item')).length).toBe(2)
    expect(comp.querySelector(sel('.sui-grid__text')).dom.textContent).toBe('首页')
  })
})
