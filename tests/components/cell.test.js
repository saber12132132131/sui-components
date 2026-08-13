/** 自动生成：cell 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-cell', () => {
  it('渲染标题/描述/值', () => {
    const comp = render('cell', {"title":"标题","label":"描述","value":"值"})
    expect(comp.querySelector(sel('.sui-cell__title')).dom.textContent).toBe('标题')
    expect(comp.querySelector(sel('.sui-cell__label')).dom.textContent).toBe('描述')
    expect(comp.querySelector(sel('.sui-cell__value')).dom.textContent).toBe('值')
  })
  it('点击触发 click', async () => {
    const comp = render('cell', {"title":"a"})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-cell'))
    expect(events.some((e) => e.name === 'click')).toBe(true)
  })
  it('isLink 显示箭头', () => {
    const comp = render('cell', {"title":"b","isLink":true})
    expect(comp.querySelector(sel('.sui-cell__arrow'))).toBeTruthy()
  })
})
