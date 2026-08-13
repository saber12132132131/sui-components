/** 自动生成：avatar 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-avatar', () => {
  it('无图显示首字', () => {
    const comp = render('avatar', {"name":"张三","size":100})
    expect(comp.querySelector(sel('.sui-avatar__placeholder')).dom.textContent).toBe('张')
  })
  it('round class', () => {
    const comp = render('avatar', {"round":true})
    expect(comp.querySelector(sel('.sui-avatar')).dom.className).toContain('main--sui-avatar--round')
  })
})
