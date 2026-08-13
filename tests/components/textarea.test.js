/** 自动生成：textarea 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-textarea', () => {
  it('渲染文本域与计数', () => {
    const comp = render('textarea', {"value":"你好","showCount":true,"maxlength":10})
    expect(comp.querySelector(sel('.sui-textarea__inner'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-textarea__count')).dom.textContent).toContain('2')
  })
})
