/** 自动生成：progress 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-progress', () => {
  it('百分比渲染', () => {
    const comp = render('progress', {"percentage":66})
    expect(comp.querySelector(sel('.sui-progress__bar')).dom.getAttribute('style')).toContain('width:66%')
  })
  it('超出 100 截断', () => {
    const comp = render('progress', {"percentage":150})
    expect(comp.instance.data.displayPercentage).toBe(100)
  })
})
