/**
 * 测试生成器：为每个组件生成独立的测试文件（tests/components/<name>.test.js）
 *
 * 为什么每组件一个文件：miniprogram-simulate 存在全局状态污染，
 * 同一 jest 环境（文件）内连续 load 多个组件后，后续组件会渲染错乱/失败。
 * jest 每个测试文件拥有独立的模块与 DOM 环境，因此每文件只测一个组件。
 *
 * 运行：node tests/_gen.js （生成后文件已提交，改本文件后重新生成）
 */
const fs = require('fs')
const path = require('path')

const OUT_DIR = path.resolve(__dirname, 'components')
fs.mkdirSync(OUT_DIR, { recursive: true })

/**
 * 每个组件的测试用例。
 * 格式: [用例名, 属性对象, 断言代码体(async 时用 asyncBody)]
 * 代码体里可直接使用: comp(渲染实例), render, tap, collectEvents, sel, expect
 */
const CASES = {
  button: [
    ['渲染默认按钮', {}, `expect(comp.querySelector(sel('.sui-btn'))).toBeTruthy()`],
    ['类型/尺寸/形状 class', { type: 'primary', size: 'small', round: true }, `const cls = comp.querySelector(sel('.sui-btn')).dom.className
expect(cls).toContain('main--sui-btn--primary')
expect(cls).toContain('main--sui-btn--small')
expect(cls).toContain('main--sui-btn--round')`],
    ['点击触发 click，disabled 不触发', {}, `const events = collectEvents(comp)
await tap(comp, sel('.sui-btn'))
expect(events.some((e) => e.name === 'click')).toBe(true)
const c2 = render('button', { disabled: true })
const events2 = collectEvents(c2)
await tap(c2, sel('.sui-btn'))
expect(events2.some((e) => e.name === 'click')).toBe(false)`, true]
  ],
  icon: [
    ['渲染内置图标 data URL', { name: 'check', color: '#1677ff' }, `expect(comp.instance.data.iconSrc).toContain('data:image/svg+xml')
expect(comp.instance.data.iconSrc).toContain('%231677ff')
expect(comp.querySelector(sel('.sui-icon'))).toBeTruthy()`],
    ['未知图标回退文字', { name: 'no-such-icon' }, `expect(comp.instance.data.iconSrc).toBe('')
expect(comp.querySelector(sel('.sui-icon__fallback'))).toBeTruthy()`],
    ['loading 图标带 spin', { name: 'loading' }, `expect(comp.querySelector(sel('.sui-icon')).dom.className).toContain('main--sui-icon--spin')`],
    ['字符串数字尺寸补 rpx 单位', { name: 'check', size: '72' }, `expect(comp.instance.data.sizeStyle).toBe('width:72rpx;height:72rpx;')`],
    ['带单位尺寸原样保留', { name: 'check', size: '20px' }, `expect(comp.instance.data.sizeStyle).toBe('width:20px;height:20px;')`],
    ['数字尺寸转 rpx', { name: 'check', size: 48 }, `expect(comp.instance.data.sizeStyle).toBe('width:48rpx;height:48rpx;')`],
    ['CSS 变量颜色注入 SVG 内部定义', { name: 'check', color: 'var(--sui-color-primary)' }, `expect(comp.instance.data.iconSrc).toContain('--sui-color-primary')
expect(comp.instance.data.iconSrc).toContain('data:image/svg+xml')`]
  ],
  tag: [
    ['类型与文本', { type: 'success', text: '已发货' }, `expect(comp.querySelector(sel('.sui-tag')).dom.className).toContain('main--sui-tag--success')
expect(comp.querySelector(sel('.sui-tag')).dom.textContent).toContain('已发货')`],
    ['关闭触发 close', { text: 'x', closable: true }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-tag__close'))
expect(events.some((e) => e.name === 'close')).toBe(true)`, true]
  ],
  badge: [
    ['超 max 显示 max+', { content: 100, max: 99 }, `expect(comp.querySelector(sel('.sui-badge')).dom.textContent).toBe('99+')`],
    ['空内容不渲染', { content: '' }, `expect(comp.querySelector(sel('.sui-badge'))).toBeFalsy()`],
    ['dot 模式', { dot: true, content: 5 }, `expect(comp.querySelector(sel('.sui-badge--dot'))).toBeTruthy()`]
  ],
  cell: [
    ['渲染标题/描述/值', { title: '标题', label: '描述', value: '值' }, `expect(comp.querySelector(sel('.sui-cell__title')).dom.textContent).toBe('标题')
expect(comp.querySelector(sel('.sui-cell__label')).dom.textContent).toBe('描述')
expect(comp.querySelector(sel('.sui-cell__value')).dom.textContent).toBe('值')`],
    ['点击触发 click', { title: 'a' }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-cell'))
expect(events.some((e) => e.name === 'click')).toBe(true)`, true],
    ['isLink 显示箭头', { title: 'b', isLink: true }, `expect(comp.querySelector(sel('.sui-cell__arrow'))).toBeTruthy()`]
  ],
  divider: [
    ['渲染线与文字', { text: '中间' }, `expect(comp.querySelectorAll(sel('.sui-divider__line')).length).toBe(2)
expect(comp.querySelector(sel('.sui-divider__text')).dom.textContent).toBe('中间')`],
    ['dashed class', { dashed: true }, `expect(comp.querySelector(sel('.sui-divider')).dom.className).toContain('main--sui-divider--dashed')`]
  ],
  avatar: [
    ['无图显示首字', { name: '张三', size: 100 }, `expect(comp.querySelector(sel('.sui-avatar__placeholder')).dom.textContent).toBe('张')`],
    ['round class', { round: true }, `expect(comp.querySelector(sel('.sui-avatar')).dom.className).toContain('main--sui-avatar--round')`]
  ],
  overlay: [
    ['show=false 不渲染', { show: false }, `expect(comp.querySelector(sel('.sui-overlay'))).toBeFalsy()`],
    ['show=true 渲染并关闭', { show: true }, `expect(comp.querySelector(sel('.sui-overlay'))).toBeTruthy()
const events = collectEvents(comp)
await tap(comp, sel('.sui-overlay'))
expect(events.some((e) => e.name === 'close')).toBe(true)`, true]
  ],
  transition: [
    ['show=true 渲染过渡节点', { show: true, name: 'fade' }, `expect(comp.querySelector(sel('.sui-transition'))).toBeTruthy()`]
  ],
  input: [
    ['渲染 label 与输入框', { label: '姓名', value: '张三' }, `expect(comp.querySelector(sel('.sui-input__label')).dom.textContent).toBe('姓名')
expect(comp.querySelector(sel('.sui-input__inner'))).toBeTruthy()`],
    ['有值且 clearable 显示清除', { value: 'abc', clearable: true }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-input__clear'))
expect(events.some((e) => e.name === 'clear')).toBe(true)
expect(events.some((e) => e.name === 'change' && e.detail === '')).toBe(true)`, true]
  ],
  textarea: [
    ['渲染文本域与计数', { value: '你好', showCount: true, maxlength: 10 }, `expect(comp.querySelector(sel('.sui-textarea__inner'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-textarea__count')).dom.textContent).toContain('2')`]
  ],
  switch: [
    ['checked 状态 class', { checked: true }, `expect(comp.querySelector(sel('.sui-switch')).dom.className).toContain('main--sui-switch--on')`],
    ['点击切换触发 change', {}, `const events = collectEvents(comp)
await tap(comp, sel('.sui-switch'))
expect(events.some((e) => e.name === 'change' && e.detail === true)).toBe(true)`, true]
  ],
  stepper: [
    ['加号触发 change', { value: 1 }, `const events = collectEvents(comp)
const btns = comp.querySelectorAll('.sui-stepper__btn')
btns[1].dispatchEvent('tap')
await new Promise((r) => setTimeout(r, 10))
expect(events.some((e) => e.name === 'change' && e.detail === 2)).toBe(true)`, true],
    ['最小值边界', { value: 1, min: 1 }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-stepper__btn'))
expect(events.some((e) => e.name === 'change')).toBe(false)`, true]
  ],
  radio: [
    ['选中态 class', { checked: true, label: '选项A' }, `expect(comp.querySelector(sel('.sui-radio__icon')).dom.className).toContain('main--sui-radio__icon--checked')
expect(comp.querySelector(sel('.sui-radio__label')).dom.textContent).toBe('选项A')`],
    ['点击触发 change', { value: 'a' }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-radio'))
expect(events.some((e) => e.name === 'change' && e.detail === 'a')).toBe(true)`, true]
  ],
  checkbox: [
    ['选中态 class', { checked: true, label: '选项' }, `expect(comp.querySelector(sel('.sui-checkbox__icon')).dom.className).toContain('main--sui-checkbox__icon--checked')`],
    ['点击触发 change', {}, `const events = collectEvents(comp)
await tap(comp, sel('.sui-checkbox'))
expect(events.some((e) => e.name === 'change' && e.detail === true)).toBe(true)`, true]
  ],
  slider: [
    ['渲染滑块', { value: 50 }, `expect(comp.querySelector(sel('.sui-slider__inner'))).toBeTruthy()`],
    ['change 事件透传', {}, `const events = collectEvents(comp)
comp.querySelector(sel('.sui-slider__inner')).dispatchEvent('change', { detail: { value: 66 } })
await new Promise((r) => setTimeout(r, 10))
expect(events.some((e) => e.name === 'change' && e.detail === 66)).toBe(true)`, true]
  ],
  rate: [
    ['渲染星数', { value: 3, count: 5 }, `expect(comp.querySelectorAll(sel('.sui-rate__item')).length).toBe(5)`],
    ['点击触发 change', { count: 5 }, `const events = collectEvents(comp)
const items = comp.querySelectorAll(sel('.sui-rate__item'))
items[2].dispatchEvent('tap', { currentTarget: { dataset: { index: 2 } } })
await new Promise((r) => setTimeout(r, 10))
expect(events.some((e) => e.name === 'change' && e.detail === 3)).toBe(true)`, true]
  ],
  search: [
    ['渲染搜索框', { placeholder: '搜索商品' }, `expect(comp.querySelector(sel('.sui-search__field'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-search__input'))).toBeTruthy()`],
    ['操作按钮触发 search', { showAction: true, value: '手机' }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-search__action'))
expect(events.some((e) => e.name === 'search' && e.detail === '手机')).toBe(true)`, true]
  ],
  toast: [
    ['show=true 渲染内容', { show: true, message: '成功啦', type: 'success' }, `expect(comp.querySelector(sel('.sui-toast'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-toast__message')).dom.textContent).toBe('成功啦')`],
    ['show=false 不渲染', { show: false }, `expect(comp.querySelector(sel('.sui-toast'))).toBeFalsy()`]
  ],
  dialog: [
    ['show=true 渲染标题与按钮', { show: true, title: '提示', content: '内容', cancelText: '取消' }, `expect(comp.querySelector(sel('.sui-dialog__title')).dom.textContent).toBe('提示')
expect(comp.querySelector(sel('.sui-dialog__btn--cancel'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-dialog__btn--confirm'))).toBeTruthy()`],
    ['确认/取消事件', { show: true, cancelText: '取消' }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-dialog__btn--confirm'))
expect(events.some((e) => e.name === 'confirm')).toBe(true)
await tap(comp, sel('.sui-dialog__btn--cancel'))
expect(events.some((e) => e.name === 'cancel')).toBe(true)`, true]
  ],
  loading: [
    ['show=true 渲染', { show: true, text: '加载中' }, `expect(comp.querySelector(sel('.sui-loading'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-loading__text')).dom.textContent).toBe('加载中')`]
  ],
  skeleton: [
    ['行数与标题占位', { title: true, row: 3 }, `expect(comp.querySelector(sel('.sui-skeleton__title'))).toBeTruthy()
expect(comp.querySelectorAll(sel('.sui-skeleton__row')).length).toBe(3)`],
    ['loading=false 渲染插槽', { loading: false }, `expect(comp.querySelector(sel('.sui-skeleton'))).toBeFalsy()`]
  ],
  popup: [
    ['show=true 渲染面板', { show: true, position: 'bottom' }, `expect(comp.querySelector(sel('.sui-popup'))).toBeTruthy()
expect(comp.querySelector(sel('.sui-popup')).dom.className).toContain('main--sui-popup--bottom')`],
    ['关闭按钮触发 close', { show: true, showClose: true }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-popup__close'))
expect(events.some((e) => e.name === 'close')).toBe(true)`, true]
  ],
  'action-sheet': [
    ['渲染操作项', { show: true, actions: [{ name: '分享' }, { name: '删除', color: '#ee0a24' }] }, `expect(comp.querySelectorAll(sel('.sui-action-sheet__item')).length).toBe(2)`],
    ['选择触发 select', { show: true, actions: [{ name: '分享' }] }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-action-sheet__item'))
expect(events.some((e) => e.name === 'select')).toBe(true)`, true]
  ],
  'notice-bar': [
    ['渲染通知文本', { text: '系统维护通知' }, `expect(comp.querySelector(sel('.sui-notice-bar'))).toBeTruthy()`],
    ['关闭触发 close', { text: 'x', closable: true }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-notice-bar__close'))
expect(events.some((e) => e.name === 'close')).toBe(true)`, true]
  ],
  progress: [
    ['百分比渲染', { percentage: 66 }, `expect(comp.querySelector(sel('.sui-progress__bar')).dom.getAttribute('style')).toContain('width:66%')`],
    ['超出 100 截断', { percentage: 150 }, `expect(comp.instance.data.displayPercentage).toBe(100)`]
  ],
  tabs: [
    ['渲染标签与激活态', { tabs: [{ title: 'A' }, { title: 'B' }], active: 1 }, `expect(comp.querySelectorAll(sel('.sui-tabs__tab')).length).toBe(2)
const tabs = comp.querySelectorAll(sel('.sui-tabs__tab'))
expect(tabs[1].dom.className).toContain('main--sui-tabs__tab--active')`],
    ['切换触发 change', { tabs: [{ title: 'A' }, { title: 'B' }] }, `const events = collectEvents(comp)
const tabs = comp.querySelectorAll(sel('.sui-tabs__tab'))
tabs[1].dispatchEvent('tap', { currentTarget: { dataset: { index: 1 } } })
await new Promise((r) => setTimeout(r, 10))
expect(events.some((e) => e.name === 'change' && e.detail === 1)).toBe(true)`, true]
  ],
  navbar: [
    ['渲染标题与返回', { title: '详情页', showBack: true }, `expect(comp.querySelector(sel('.sui-navbar__title')).dom.textContent).toBe('详情页')
expect(comp.querySelector(sel('.sui-navbar__btn'))).toBeTruthy()`]
  ],
  sticky: [
    ['sticky 样式生效', { offsetTop: 10 }, `expect(comp.instance.data.contentStyle).toContain('position:sticky')
expect(comp.instance.data.contentStyle).toContain('top:10rpx')`]
  ],
  'back-top': [
    ['show=true 渲染', { show: true }, `expect(comp.querySelector(sel('.sui-back-top'))).toBeTruthy()`]
  ],
  tabbar: [
    ['渲染标签项', { list: [{ pagePath: '/pages/a', text: '首页', icon: 'home' }, { pagePath: '/pages/b', text: '我的', icon: 'user' }], active: 0 }, `expect(comp.querySelectorAll(sel('.sui-tabbar__item')).length).toBe(2)`],
    ['切换触发 change', { list: [{ pagePath: '/pages/a', text: '首页', icon: 'home' }] }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-tabbar__item'))
expect(events.some((e) => e.name === 'change' && e.detail === 0)).toBe(true)`, true]
  ],
  empty: [
    ['渲染描述', { description: '暂无数据' }, `expect(comp.querySelector(sel('.sui-empty__description')).dom.textContent).toBe('暂无数据')`],
    ['按钮触发 button 事件', { showButton: true, buttonText: '重试' }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-empty__button'))
expect(events.some((e) => e.name === 'button')).toBe(true)`, true]
  ],
  collapse: [
    ['accordion 切换展开', { accordion: true, value: '' }, `const events = collectEvents(comp)
comp.instance.onToggle({ detail: { name: 'p1', disabled: false } })
expect(events.some((e) => e.name === 'change' && e.detail === 'p1')).toBe(true)`],
    ['多选模式追加', { value: ['p1'] }, `const events = collectEvents(comp)
comp.instance.onToggle({ detail: { name: 'p2', disabled: false } })
expect(events.some((e) => e.name === 'change' && e.detail.includes('p2'))).toBe(true)`]
  ],
  'collapse-item': [
    ['渲染标题', { title: '面板一' }, `expect(comp.querySelector(sel('.sui-collapse-item__title')).dom.textContent).toBe('面板一')`]
  ],
  swiper: [
    ['渲染轮播项', { list: [{ image: 'a.png' }, { image: 'b.png' }] }, `expect(comp.querySelectorAll(sel('.sui-swiper__item')).length).toBe(2)`]
  ],
  grid: [
    ['渲染宫格项', { list: [{ icon: 'home', text: '首页' }, { icon: 'user', text: '我的' }] }, `expect(comp.querySelectorAll(sel('.sui-grid__item')).length).toBe(2)
expect(comp.querySelector(sel('.sui-grid__text')).dom.textContent).toBe('首页')`]
  ],
  steps: [
    ['渲染步骤与状态', { steps: [{ text: '下单' }, { text: '支付' }, { text: '发货' }], active: 1 }, `expect(comp.querySelectorAll(sel('.sui-steps__item')).length).toBe(3)
const items = comp.querySelectorAll(sel('.sui-steps__item'))
expect(items[0].dom.className).toContain('main--sui-steps__item--finish')
expect(items[1].dom.className).toContain('main--sui-steps__item--active')
expect(items[2].dom.className).toContain('main--sui-steps__item--wait')`]
  ],
  timeline: [
    ['渲染时间线项', { items: [{ title: '已发货', time: '12:00' }, { title: '已签收' }] }, `expect(comp.querySelectorAll(sel('.sui-timeline__item')).length).toBe(2)
expect(comp.querySelector(sel('.sui-timeline__title')).dom.textContent).toBe('已发货')`]
  ],
  price: [
    ['分转元显示', { value: 1999 }, `expect(comp.instance.data.integerPart).toBe('19')
expect(comp.instance.data.decimalPart).toBe('.99')`],
    ['千分位', { value: 1234567, thousands: true }, `expect(comp.instance.data.integerPart).toBe('12,345')`]
  ],
  countdown: [
    ['计算倒计时数值', {}, `const c2 = render('countdown', { timestamp: Date.now() + 3723000, showDays: true })
const d = c2.instance.data
expect(d.hours).toBe('01')
expect(d.minutes).toBe('02')
expect(d.seconds).toMatch(/^0[23]$/)`]
  ],
  'goods-card': [
    ['渲染商品信息', { goods: { image: 'a.png', title: '测试商品', price: 1999, tag: '新品' } }, `expect(comp.querySelector(sel('.sui-goods-card__title')).dom.textContent).toBe('测试商品')
expect(comp.querySelector(sel('.sui-goods-card__tag')).dom.textContent).toBe('新品')`],
    ['点击购物车触发 cart', { goods: { image: 'a.png', title: 'x', price: 100 } }, `const events = collectEvents(comp)
await tap(comp, sel('.sui-goods-card__cart'))
expect(events.some((e) => e.name === 'cart')).toBe(true)`, true]
  ]
}

let generated = 0
for (const [compName, cases] of Object.entries(CASES)) {
  const lines = []
  lines.push(`/** 自动生成：${compName} 组件测试（勿手改，改 tests/_gen.js 后重新生成） */`)
  lines.push(`const { render, tap, collectEvents, sel } = require('../helpers')`)
  lines.push('')
  lines.push(`describe('sui-${compName}', () => {`)
  cases.forEach(([title, data, body, isAsync]) => {
    const dataStr = typeof data === 'function' ? data() : data
    lines.push(`  it('${title}', ${isAsync ? 'async ' : ''}() => {`)
    lines.push(`    const comp = render('${compName}', ${JSON.stringify(dataStr)})`)
    body.split('\n').forEach((line) => lines.push(`    ${line}`))
    lines.push(`  })`)
  })
  lines.push('})')
  lines.push('')
  const file = path.join(OUT_DIR, `${compName}.test.js`)
  fs.writeFileSync(file, lines.join('\n'))
  generated++
}

console.log(`生成 ${generated} 个测试文件 -> ${OUT_DIR}`)
