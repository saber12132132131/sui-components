/**
 * sui-components 组件单测公共工具（miniprogram-simulate）
 * 注意：加载的是 dist 构建产物，跑测试前先 npm run build
 */
const path = require('path')
const simulate = require('miniprogram-simulate')

const DIST = path.resolve(__dirname, '..', 'dist')

/**
 * 组件 id 缓存。
 * 原因：miniprogram-simulate 的 runJs 依赖 `delete require.cache` 使组件 JS 可重复执行，
 * 但在 jest 环境下该机制不生效，同一路径二次 load 生成的组件 id 不会注册，
 * 导致 simulate.render 返回 undefined。因此每个组件路径只 load 一次。
 */
const idCache = {}

function loadId(compName) {
  if (!idCache[compName]) {
    // 使用纯 js 模拟编译器（官方编译器 miniprogram-compiler 有全局状态缓存 bug，
    // 多组件连续 load 后会渲染错乱）
    idCache[compName] = simulate.load(path.join(DIST, compName, 'index'), {
      compiler: 'simulate'
    })
  }
  return idCache[compName]
}

/**
 * 加载并渲染组件
 * @param {string} compName 组件目录名
 * @param {Record<string, unknown>} data 初始属性
 */
function render(compName, data = {}) {
  const id = loadId(compName)
  const comp = simulate.render(id)
  if (data && Object.keys(data).length) {
    comp.setData(data)
  }
  const parent = document.createElement('parent-wrapper')
  comp.attach(parent)
  return comp
}

/** 触发组件实例上的 tap 事件（带 dataset），事件派发是异步的，需 await */
async function tap(comp, selector, dataset = {}) {
  const el = comp.querySelector(selector)
  if (!el) throw new Error(`未找到节点: ${selector}`)
  el.dispatchEvent('tap', dataset)
  // dispatchEvent 内部通过 Promise.resolve().then 派发，等待事件链完成
  await new Promise((r) => setTimeout(r, 10))
  return el
}

/**
 * 注意：simulate 的 querySelector 能直接用原始 class 名查询
 * （内部会自动处理 classPrefix 前缀），无需特殊包装。
 */
const sel = (cls) => cls

/** 收集组件触发的事件 */
function collectEvents(comp) {
  const events = []
  const instance = comp.instance
  const origTrigger = instance.triggerEvent
  instance.triggerEvent = function (name, detail) {
    events.push({ name, detail })
    return origTrigger.apply(this, arguments)
  }
  return events
}

module.exports = { render, tap, collectEvents, sel, DIST }
