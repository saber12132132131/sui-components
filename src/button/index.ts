Component({
  options: {
    styleIsolation: 'apply-shared'
  },
  externalClasses: ['custom-class'],
  properties: {
    /** 按钮类型: default/primary/success/warning/danger */
    type: { type: String, value: 'default' },
    /** 尺寸: normal/small/large/mini */
    size: { type: String, value: 'normal' },
    /** 朴素按钮（描边） */
    plain: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    loading: { type: Boolean, value: false },
    /** 加载文案（可选） */
    loadingText: { type: String, value: '' },
    /** 圆角胶囊 */
    round: { type: Boolean, value: false },
    square: { type: Boolean, value: false },
    /** 块级按钮（100% 宽） */
    block: { type: Boolean, value: false },
    /** 自定义背景色（十六进制） */
    color: { type: String, value: '' },
    /** 微信开放能力: contact/share/getPhoneNumber/getUserInfo/openSetting/chooseAvatar 等 */
    openType: { type: String, value: '' },
    customStyle: { type: String, value: '' }
  },
  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.disabled || this.data.loading) return
      this.triggerEvent('click', e)
    },
    onOpenTypeEvent(e: WechatMiniprogram.CustomEvent) {
      this.triggerEvent(e.type, e.detail)
    }
  }
})
