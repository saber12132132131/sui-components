/** 自动生成：tabs 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-tabs', () => {
  it('渲染标签与激活态', () => {
    const comp = render('tabs', {"tabs":[{"title":"A"},{"title":"B"}],"active":1})
    expect(comp.querySelectorAll(sel('.sui-tabs__tab')).length).toBe(2)
    const tabs = comp.querySelectorAll(sel('.sui-tabs__tab'))
    expect(tabs[1].dom.className).toContain('main--sui-tabs__tab--active')
  })
  it('切换触发 change', async () => {
    const comp = render('tabs', {"tabs":[{"title":"A"},{"title":"B"}]})
    const events = collectEvents(comp)
    const tabs = comp.querySelectorAll(sel('.sui-tabs__tab'))
    tabs[1].dispatchEvent('tap', { currentTarget: { dataset: { index: 1 } } })
    await new Promise((r) => setTimeout(r, 10))
    expect(events.some((e) => e.name === 'change' && e.detail === 1)).toBe(true)
  })
})
