Page({
  data: {
    groups: [
      { name: '基础组件', desc: 'button / icon / tag / badge / cell 等', url: '/pages/basic/index' },
      { name: '表单组件', desc: 'input / switch / stepper / radio / slider 等', url: '/pages/form/index' },
      { name: '反馈组件', desc: 'toast / dialog / popup / action-sheet 等', url: '/pages/feedback/index' },
      { name: '导航组件', desc: 'tabs / navbar / tabbar / back-top 等', url: '/pages/nav/index' },
      { name: '展示组件', desc: 'empty / collapse / swiper / steps 等', url: '/pages/display/index' },
      { name: '业务组件', desc: 'price / countdown / goods-card', url: '/pages/business/index' }
    ]
  },
  onNavigate(e) {
    wx.navigateTo({ url: e.currentTarget.dataset.url })
  }
})
