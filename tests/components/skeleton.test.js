/** 自动生成：skeleton 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-skeleton', () => {
  it('行数与标题占位', () => {
    const comp = render('skeleton', {"title":true,"row":3})
    expect(comp.querySelector(sel('.sui-skeleton__title'))).toBeTruthy()
    expect(comp.querySelectorAll(sel('.sui-skeleton__row')).length).toBe(3)
  })
  it('loading=false 渲染插槽', () => {
    const comp = render('skeleton', {"loading":false})
    expect(comp.querySelector(sel('.sui-skeleton'))).toBeFalsy()
  })
})
