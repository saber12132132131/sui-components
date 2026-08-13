/** 自动生成：empty 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-empty', () => {
  it('渲染描述', () => {
    const comp = render('empty', {"description":"暂无数据"})
    expect(comp.querySelector(sel('.sui-empty__description')).dom.textContent).toBe('暂无数据')
  })
  it('按钮触发 button 事件', async () => {
    const comp = render('empty', {"showButton":true,"buttonText":"重试"})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-empty__button'))
    expect(events.some((e) => e.name === 'button')).toBe(true)
  })
})
