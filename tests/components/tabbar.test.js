/** 自动生成：tabbar 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-tabbar', () => {
  it('渲染标签项', () => {
    const comp = render('tabbar', {"list":[{"pagePath":"/pages/a","text":"首页","icon":"home"},{"pagePath":"/pages/b","text":"我的","icon":"user"}],"active":0})
    expect(comp.querySelectorAll(sel('.sui-tabbar__item')).length).toBe(2)
  })
  it('切换触发 change', async () => {
    const comp = render('tabbar', {"list":[{"pagePath":"/pages/a","text":"首页","icon":"home"}]})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-tabbar__item'))
    expect(events.some((e) => e.name === 'change' && e.detail === 0)).toBe(true)
  })
})
