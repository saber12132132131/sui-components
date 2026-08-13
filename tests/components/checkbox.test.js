/** 自动生成：checkbox 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-checkbox', () => {
  it('选中态 class', () => {
    const comp = render('checkbox', {"checked":true,"label":"选项"})
    expect(comp.querySelector(sel('.sui-checkbox__icon')).dom.className).toContain('main--sui-checkbox__icon--checked')
  })
  it('点击触发 change', async () => {
    const comp = render('checkbox', {})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-checkbox'))
    expect(events.some((e) => e.name === 'change' && e.detail === true)).toBe(true)
  })
})
