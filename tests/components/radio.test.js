/** 自动生成：radio 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-radio', () => {
  it('选中态 class', () => {
    const comp = render('radio', {"checked":true,"label":"选项A"})
    expect(comp.querySelector(sel('.sui-radio__icon')).dom.className).toContain('main--sui-radio__icon--checked')
    expect(comp.querySelector(sel('.sui-radio__label')).dom.textContent).toBe('选项A')
  })
  it('点击触发 change', async () => {
    const comp = render('radio', {"value":"a"})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-radio'))
    expect(events.some((e) => e.name === 'change' && e.detail === 'a')).toBe(true)
  })
})
