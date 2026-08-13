import { getIcon } from './icons'

/**
 * CSS 变量兜底值：SVG 作为 <image> 的 data URL 渲染时是独立文档，
 * 无法继承页面上的 CSS 变量。因此当 color 传入 var(--sui-*) 时，
 * 在 SVG 内部注入同名变量定义，保证主题化颜色仍能生效。
 */
const TOKEN_FALLBACKS: Record<string, string> = {
  '--sui-color-primary': '#1677ff',
  '--sui-color-success': '#07c160',
  '--sui-color-warning': '#ff976a',
  '--sui-color-danger': '#ee0a24',
  '--sui-color-text': '#323233',
  '--sui-color-text-secondary': '#969799',
  '--sui-color-text-placeholder': '#c8c9cc',
  '--sui-color-border': '#ebedf0',
  '--sui-color-bg': '#f7f8fa',
  '--sui-color-bg-light': '#ffffff'
}

/**
 * 尺寸归一化：
 * - 数字 40        -> '40rpx'
 * - 字符串 '40'    -> '40rpx'（wxml 传参为字符串，必须补单位）
 * - 字符串 '40rpx' -> 原样
 * - 字符串 '20px'  -> 原样
 */
function normalizeSize(size: unknown): string {
  const s = String(size ?? 40).trim()
  const m = /^(-?[\d.]+)(px|rpx)?$/i.exec(s)
  if (!m) return '40rpx'
  return m[2] ? s : `${parseFloat(m[1])}rpx`
}

/** 若颜色含 CSS 变量，生成 SVG 内部变量定义（SVG 是独立文档，无法继承页面变量） */
function buildTokenStyle(color: string): string {
  if (!/var\(\s*--/.test(color)) return ''
  const style = Object.entries(TOKEN_FALLBACKS)
    .map(([k, v]) => `${k}:${v};`)
    .join('')
  return `<style>svg{${style}}</style>`
}

Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 图标名，见 icons.ts 内置集合 */
    name: { type: String, value: '' },
    /** 尺寸：数字按 rpx 处理，字符串数字也按 rpx，带单位字符串原样（如 '40rpx'、'20px'） */
    size: { type: null, value: 40 },
    /** 颜色（十六进制、css 颜色名或 var(--sui-*) 变量） */
    color: { type: String, value: '#323233' },
    /** 旋转动画（loading 图标默认开启） */
    spin: { type: Boolean, value: false },
    /** 自定义内联样式 */
    customStyle: { type: String, value: '' }
  },
  data: {
    iconSrc: '',
    sizeStyle: ''
  },
  observers: {
    'name, color, size'() {
      this.update()
    }
  },
  lifetimes: {
    attached() {
      this.update()
    }
  },
  methods: {
    update() {
      const { name, color, size } = this.data
      const icon = getIcon(name)
      const sizeNum = normalizeSize(size)
      if (!icon) {
        this.setData({ iconSrc: '', sizeStyle: `width:${sizeNum};height:${sizeNum};` })
        return
      }
      const paths = icon.paths
        .map((p) => `<path d="${p}"/>`)
        .join('')
      const fillRule = icon.fillRule ? ` fill-rule="${icon.fillRule}"` : ''
      const tokenStyle = buildTokenStyle(color)
      const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"${fillRule} fill="${color}">${tokenStyle}${paths}</svg>`
      this.setData({
        iconSrc: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
        sizeStyle: `width:${sizeNum};height:${sizeNum};`
      })
    }
  }
})
