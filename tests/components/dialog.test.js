/** 自动生成：dialog 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-dialog', () => {
  it('show=true 渲染标题与按钮', () => {
    const comp = render('dialog', {"show":true,"title":"提示","content":"内容","cancelText":"取消"})
    expect(comp.querySelector(sel('.sui-dialog__title')).dom.textContent).toBe('提示')
    expect(comp.querySelector(sel('.sui-dialog__btn--cancel'))).toBeTruthy()
    expect(comp.querySelector(sel('.sui-dialog__btn--confirm'))).toBeTruthy()
  })
  it('确认/取消事件', async () => {
    const comp = render('dialog', {"show":true,"cancelText":"取消"})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-dialog__btn--confirm'))
    expect(events.some((e) => e.name === 'confirm')).toBe(true)
    await tap(comp, sel('.sui-dialog__btn--cancel'))
    expect(events.some((e) => e.name === 'cancel')).toBe(true)
  })
})
