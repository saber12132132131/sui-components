/** 自动生成：toast 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-toast', () => {
  it('show=true 渲染内容', () => {
    const comp = render('toast', {"show":true,"message":"成功啦","type":"success"})
    expect(comp.querySelector(sel('.sui-toast'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-toast__message')).dom.textContent).toBe('成功啦')
  })
  it('show=false 不渲染', () => {
    const comp = render('toast', {"show":false})
    expect(comp.querySelector(sel('.sui-toast'))).toBeFalsy()
  })
})
