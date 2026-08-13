/** 自动生成：back-top 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-back-top', () => {
  it('show=true 渲染', () => {
    const comp = render('back-top', {"show":true})
    expect(comp.querySelector(sel('.sui-back-top'))).toBeTruthy()
  })
})
