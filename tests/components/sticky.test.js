/** 自动生成：sticky 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-sticky', () => {
  it('sticky 样式生效', () => {
    const comp = render('sticky', {"offsetTop":10})
    expect(comp.instance.data.contentStyle).toContain('position:sticky')
    expect(comp.instance.data.contentStyle).toContain('top:10rpx')
  })
})
