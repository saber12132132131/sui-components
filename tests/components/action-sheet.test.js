/** 自动生成：action-sheet 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-action-sheet', () => {
  it('渲染操作项', () => {
    const comp = render('action-sheet', {"show":true,"actions":[{"name":"分享"},{"name":"删除","color":"#ee0a24"}]})
    expect(comp.querySelectorAll(sel('.sui-action-sheet__item')).length).toBe(2)
  })
  it('选择触发 select', async () => {
    const comp = render('action-sheet', {"show":true,"actions":[{"name":"分享"}]})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-action-sheet__item'))
    expect(events.some((e) => e.name === 'select')).toBe(true)
  })
})
