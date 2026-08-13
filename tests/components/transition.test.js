/** 自动生成：transition 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-transition', () => {
  it('show=true 渲染过渡节点', () => {
    const comp = render('transition', {"show":true,"name":"fade"})
    expect(comp.querySelector(sel('.sui-transition'))).toBeTruthy()
  })
})
