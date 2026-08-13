/**
 * 页面级组合渲染验证：模拟 demo 首页内容，确认多个组件组合渲染正常
 * （覆盖 app.json 全局注册场景下 首页 wxml + 组件的组合）
 */
const path = require('path')
const simulate = require('miniprogram-simulate')

const LIB = path.resolve(__dirname, '..', 'examples', 'lib', 'sui-components')

// 包装组件：wxml 复用首页内容
const wrapperPath = path.resolve(__dirname, 'fixtures', 'page-home')
const fs = require('fs')
fs.mkdirSync(wrapperPath, { recursive: true })
fs.writeFileSync(
  path.join(wrapperPath, 'index.json'),
  JSON.stringify({
    component: true,
    usingComponents: {
      'sui-icon': '../../../examples/lib/sui-components/icon/index',
      'sui-cell': '../../../examples/lib/sui-components/cell/index',
      'sui-button': '../../../examples/lib/sui-components/button/index',
      'sui-badge': '../../../examples/lib/sui-components/badge/index'
    }
  })
)
fs.writeFileSync(
  path.join(wrapperPath, 'index.wxml'),
  `<view class="demo-home">
  <view class="demo-home__header">
    <sui-icon name="star-filled" size="72" color="#1677ff" />
    <text class="demo-home__title">sui-components</text>
  </view>
  <view wx:for="{{groups}}" wx:key="name" class="demo-home__item" data-url="{{item.url}}">
    <view class="demo-home__item-body">
      <text class="demo-home__item-name">{{item.name}}</text>
      <text class="demo-home__item-desc">{{item.desc}}</text>
    </view>
    <sui-icon name="arrow-right" size="28" color="#c8c9cc" />
  </view>
  <sui-cell title="单元格" value="内容" />
  <sui-button type="primary">按钮</sui-button>
  <sui-badge content="5"><sui-button size="mini">徽标</sui-button></sui-badge>
</view>`
)
fs.writeFileSync(
  path.join(wrapperPath, 'index.wxss'),
  `.demo-home__header{display:flex;flex-direction:column;align-items:center;padding:80rpx 0 48rpx;background:#fff;}
.demo-home__title{margin-top:16rpx;font-size:44rpx;font-weight:700;}
.demo-home__item{display:flex;align-items:center;margin:24rpx;padding:32rpx 24rpx;background:#fff;border-radius:16rpx;}
.demo-home__item-body{flex:1;}
.demo-home__item-name{display:block;font-size:30rpx;font-weight:600;}
.demo-home__item-desc{display:block;margin-top:8rpx;font-size:24rpx;color:#969799;}`
)
fs.writeFileSync(path.join(wrapperPath, 'index.js'), `Component({ data: { groups: [
  { name: '基础组件', desc: 'button / icon / tag', url: '/pages/basic/index' },
  { name: '表单组件', desc: 'input / switch', url: '/pages/form/index' }
] } })`)

test('demo 首页组合渲染', () => {
  const id = simulate.load(path.join(wrapperPath, 'index'), { compiler: 'simulate' })
  const comp = simulate.render(id)
  const parent = document.createElement('parent-wrapper')
  comp.attach(parent)

  // 页面根与标题（宿主组件前缀 main--）
  expect(comp.querySelector('.demo-home')).toBeTruthy()
  expect(comp.querySelector('.demo-home__title').dom.textContent).toBe('sui-components')
  // 列表项（wx:for）
  expect(comp.querySelectorAll('.demo-home__item').length).toBe(2)
  expect(comp.querySelector('.demo-home__item-name').dom.textContent).toBe('基础组件')
  // 嵌套子组件：simulate 的 querySelector 不穿透子组件 shadowRoot，
  // 通过 innerHTML 断言子组件真实渲染（class 前缀为子组件 tagName）
  const html = comp.dom.innerHTML
  expect(html).toContain('sui-cell--sui-cell__title') // cell 渲染出标题
  expect(html).toContain('sui-button--sui-btn--primary') // button 渲染出类型
  expect(html).toContain('sui-badge--sui-badge') // badge 渲染出徽标
  expect(html).toContain('sui-icon--sui-icon') // icon 渲染出图标节点
  expect(html).toContain('>5<') // badge 内容
})
