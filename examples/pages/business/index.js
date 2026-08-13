Page({
  data: {
    endTime: Date.now() + 3600 * 1000 + 25 * 60 * 1000,
    goods: {
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      title: 'Nike 耐克官方 Air Max 270 男子运动鞋气垫休闲鞋',
      desc: '经典气垫，舒适百搭',
      price: 89900,
      originPrice: 109900,
      tag: '新品',
      sold: '1000+'
    }
  },
  onCart() {
    wx.showToast({ title: '已加入购物车', icon: 'none' })
  },
  onGoodsClick() {
    wx.showToast({ title: '点击了商品卡片', icon: 'none' })
  },
  onCountdownFinish() {
    wx.showToast({ title: '倒计时结束', icon: 'none' })
  }
})
