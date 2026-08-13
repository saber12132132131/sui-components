/** 自动生成：search 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-search', () => {
  it('渲染搜索框', () => {
    const comp = render('search', {"placeholder":"搜索商品"})
    expect(comp.querySelector(sel('.sui-search__field'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-search__input'))).toBeTruthy()
  })
  it('操作按钮触发 search', async () => {
    const comp = render('search', {"showAction":true,"value":"手机"})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-search__action'))
    expect(events.some((e) => e.name === 'search' && e.detail === '手机')).toBe(true)
  })
})
