/** 自动生成：steps 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-steps', () => {
  it('渲染步骤与状态', () => {
    const comp = render('steps', {"steps":[{"text":"下单"},{"text":"支付"},{"text":"发货"}],"active":1})
    expect(comp.querySelectorAll(sel('.sui-steps__item')).length).toBe(3)
    const items = comp.querySelectorAll(sel('.sui-steps__item'))
    expect(items[0].dom.className).toContain('main--sui-steps__item--finish')
    expect(items[1].dom.className).toContain('main--sui-steps__item--active')
    expect(items[2].dom.className).toContain('main--sui-steps__item--wait')
  })
})
