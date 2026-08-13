/**
 * sui-components 构建脚本
 * 1. tsc 编译 src/**\/*.ts -> dist/
 * 2. 拷贝 .wxml/.wxss/.json 静态文件到 dist/（保持目录结构）
 * 3. 生成 dist/index.js 组件清单
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const DEMO_LIB = path.join(ROOT, 'examples', 'lib', 'sui-components');
const STATIC_EXT = ['.wxml', '.wxss', '.json', '.md'];

function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}

function copyStatic(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += copyStatic(full);
    } else if (STATIC_EXT.includes(path.extname(entry.name))) {
      const rel = path.relative(SRC, full);
      const dest = path.join(DIST, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(full, dest);
      count++;
    }
  }
  return count;
}

console.log('[build] 编译 TypeScript...');
execSync('npx tsc -p tsconfig.json', { stdio: 'inherit', cwd: ROOT });

console.log('[build] 拷贝静态文件...');
const copied = copyStatic(SRC);
console.log(`[build] 拷贝 ${copied} 个静态文件`);

// 生成组件清单
const components = fs
  .readdirSync(SRC, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(SRC, d.name, 'index.json')))
  .map((d) => d.name)
  .sort();

const indexJs = `/**
 * sui-components 组件清单（自动生成，勿手改）
 * 用法: 在 app.json 中 "usingComponents" 引入, 如 "sui-button": "sui-components/button/index"
 */
module.exports = ${JSON.stringify(components, null, 2)};
`;
fs.writeFileSync(path.join(DIST, 'index.js'), indexJs);
console.log(`[build] 完成，共 ${components.length} 个组件`);

// 同步到 demo 小程序（examples/lib/sui-components）：
// 微信开发者工具禁止 usingComponents 引用项目（examples/）之外的路径，
// 因此 demo 必须在项目内引用组件副本。
console.log('[build] 同步 dist -> examples/lib/sui-components ...');
rmrf(DEMO_LIB);
fs.cpSync(DIST, DEMO_LIB, { recursive: true });
console.log('[build] 同步完成');
