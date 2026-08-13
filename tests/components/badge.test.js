/** 自动生成：badge 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-badge', () => {
  it('超 max 显示 max+', () => {
    const comp = render('badge', {"content":100,"max":99})
    expect(comp.querySelector(sel('.sui-badge')).dom.textContent).toBe('99+')
  })
  it('空内容不渲染', () => {
    const comp = render('badge', {"content":""})
    expect(comp.querySelector(sel('.sui-badge'))).toBeFalsy()
  })
  it('dot 模式', () => {
    const comp = render('badge', {"dot":true,"content":5})
    expect(comp.querySelector(sel('.sui-badge--dot'))).toBeTruthy()
  })
})
