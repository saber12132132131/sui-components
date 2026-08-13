/** 自动生成：collapse-item 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-collapse-item', () => {
  it('渲染标题', () => {
    const comp = render('collapse-item', {"title":"面板一"})
    expect(comp.querySelector(sel('.sui-collapse-item__title')).dom.textContent).toBe('面板一')
  })
})
