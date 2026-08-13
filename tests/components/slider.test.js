/** 自动生成：slider 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-slider', () => {
  it('渲染滑块', () => {
    const comp = render('slider', {"value":50})
    expect(comp.querySelector(sel('.sui-slider__inner'))).toBeTruthy()
  })
  it('change 事件透传', async () => {
    const comp = render('slider', {})
    const events = collectEvents(comp)
    comp.querySelector(sel('.sui-slider__inner')).dispatchEvent('change', { detail: { value: 66 } })
    await new Promise((r) => setTimeout(r, 10))
    expect(events.some((e) => e.name === 'change' && e.detail === 66)).toBe(true)
  })
})
