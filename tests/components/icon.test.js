/** 自动生成：icon 组件测试（勿手改，改 tests/_gen.js 后重新生成） */
const { render, tap, collectEvents, sel } = require('../helpers')

describe('sui-icon', () => {
  it('渲染内置图标 data URL', () => {
    const comp = render('icon', {"name":"check","color":"#1677ff"})
    expect(comp.instance.data.iconSrc).toContain('data:image/svg+xml')
    expect(comp.instance.data.iconSrc).toContain('%231677ff')
    expect(comp.querySelector(sel('.sui-icon'))).toBeTruthy()
  })
  it('未知图标回退文字', () => {
    const comp = render('icon', {"name":"no-such-icon"})
    expect(comp.instance.data.iconSrc).toBe('')
    expect(comp.querySelector(sel('.sui-icon__fallback'))).toBeTruthy()
  })
  it('loading 图标带 spin', () => {
    const comp = render('icon', {"name":"loading"})
    expect(comp.querySelector(sel('.sui-icon')).dom.className).toContain('main--sui-icon--spin')
  })
  it('字符串数字尺寸补 rpx 单位', () => {
    const comp = render('icon', {"name":"check","size":"72"})
    expect(comp.instance.data.sizeStyle).toBe('width:72rpx;height:72rpx;')
  })
  it('带单位尺寸原样保留', () => {
    const comp = render('icon', {"name":"check","size":"20px"})
    expect(comp.instance.data.sizeStyle).toBe('width:20px;height:20px;')
  })
  it('数字尺寸转 rpx', () => {
    const comp = render('icon', {"name":"check","size":48})
    expect(comp.instance.data.sizeStyle).toBe('width:48rpx;height:48rpx;')
  })
  it('CSS 变量颜色注入 SVG 内部定义', () => {
    const comp = render('icon', {"name":"check","color":"var(--sui-color-primary)"})
    expect(comp.instance.data.iconSrc).toContain('--sui-color-primary')
    expect(comp.instance.data.iconSrc).toContain('data:image/svg+xml')
  })
})
