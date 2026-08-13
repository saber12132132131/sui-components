Page({
  data: {
    tabActive: 0,
    backTopShow: false,
    tabbarActive: 0
  },
  onTabChange(e) {
    this.setData({ tabActive: e.detail })
  },
  onPageScroll(e) {
    this.setData({ backTopShow: e.scrollTop > 200 })
  },
  onTabbarChange(e) {
    this.setData({ tabbarActive: e.detail })
    wx.showToast({ title: '切换: ' + e.detail, icon: 'none' })
  }
})
