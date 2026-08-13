/** 自动生成：input 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-input', () => {
  it('渲染 label 与输入框', () => {
    const comp = render('input', {"label":"姓名","value":"张三"})
    expect(comp.querySelector(sel('.sui-input__label')).dom.textContent).toBe('姓名')
    expect(comp.querySelector(sel('.sui-input__inner'))).toBeTruthy()
  })
  it('有值且 clearable 显示清除', async () => {
    const comp = render('input', {"value":"abc","clearable":true})
    const events = collectEvents(comp)
    await tap(comp, sel('.sui-input__clear'))
    expect(events.some((e) => e.name === 'clear')).toBe(true)
    expect(events.some((e) => e.name === 'change' && e.detail === '')).toBe(true)
  })
})
