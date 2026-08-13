Page({
  data: {
    collapseValue: ['p1']
  },
  onCollapse(e) {
    this.setData({ collapseValue: e.detail })
  }
})
