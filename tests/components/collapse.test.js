/** 自动生成：collapse 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-collapse', () => {
  it('accordion 切换展开', () => {
    const comp = render('collapse', {"accordion":true,"value":""})
    const events = collectEvents(comp)
    comp.instance.onToggle({ detail: { name: 'p1', disabled: false } })
    expect(events.some((e) => e.name === 'change' && e.detail === 'p1')).toBe(true)
  })
  it('多选模式追加', () => {
    const comp = render('collapse', {"value":["p1"]})
    const events = collectEvents(comp)
    comp.instance.onToggle({ detail: { name: 'p2', disabled: false } })
    expect(events.some((e) => e.name === 'change' && e.detail.includes('p2'))).toBe(true)
  })
})
