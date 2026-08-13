/** 验证 examples 下所有 wxml 语法（用微信官方编译器） */
const path = require('path')
const fs = require('fs')
const compiler = require('miniprogram-compiler')

const root = path.resolve(__dirname, '..', 'examples')
global.window = global.window || {} // wcc 产物依赖 window 全局
const compileString = compiler.wxmlToJs(root, {})
const gwx = new Function(compileString)()

const files = []
function walk(dir) {
  if (!fs.existsSync(dir)) return
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full)
    else if (e.name.endsWith('.wxml')) files.push(full)
  }
}
walk(path.join(root, 'pages'))
walk(path.join(root, 'lib'))

let errors = 0
for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, '/')
  try {
    gwx(rel)
  } catch (e) {
    errors++
    console.log('✗ 编译失败:', rel, '->', (e.message || '').split('\n')[0])
  }
}
console.log(`共 ${files.length} 个 wxml，失败 ${errors} 个`)
process.exit(errors ? 1 : 0)
