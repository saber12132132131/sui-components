/** 自动生成：timeline 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-timeline', () => {
  it('渲染时间线项', () => {
    const comp = render('timeline', {"items":[{"title":"已发货","time":"12:00"},{"title":"已签收"}]})
    expect(comp.querySelectorAll(sel('.sui-timeline__item')).length).toBe(2)
    expect(comp.querySelector(sel('.sui-timeline__title')).dom.textContent).toBe('已发货')
  })
})
