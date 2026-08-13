/** 自动生成：swiper 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-swiper', () => {
  it('渲染轮播项', () => {
    const comp = render('swiper', {"list":[{"image":"a.png"},{"image":"b.png"}]})
    expect(comp.querySelectorAll(sel('.sui-swiper__item')).length).toBe(2)
  })
})
