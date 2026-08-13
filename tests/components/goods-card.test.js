/** 自动生成：goods-card 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-goods-card', () => {
  it('渲染商品信息', () => {
    const comp = render('goods-card', {"goods":{"image":"a.png","title":"测试商品","price":1999,"tag":"新品"}})
    expect(comp.querySelector(sel('.sui-goods-card__title')).dom.textContent).toBe('测试商品')
    expect(comp.querySelector(sel('.sui-goods-card__tag')).dom.textContent).toBe('新品')
  })
  it('点击购物车触发 cart', async () => {
    const comp = render('goods-card', {"goods":{"image":"a.png","title":"x","price":100}})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-goods-card__cart'))
    expect(events.some((e) => e.name === 'cart')).toBe(true)
  })
})
