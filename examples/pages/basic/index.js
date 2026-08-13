Page({
  data: {
    avatarSrc: ''
  },
  onAvatarError() {
    wx.showToast({ title: '图片加载失败，已显示占位', icon: 'none' })
  },
  onCellClick() {
    wx.showToast({ title: 'cell 被点击', icon: 'none' })
  }
})
