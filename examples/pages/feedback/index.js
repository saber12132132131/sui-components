Page({
  data: {
    toastShow: false,
    toastMessage: '',
    toastType: '',
    dialogShow: false,
    loadingShow: false,
    popupShow: false,
    sheetShow: false
  },
  showToast(e) {
    const { type, message } = e.currentTarget.dataset
    this.setData({ toastShow: true, toastType: type || '', toastMessage: message })
  },
  closeToast() {
    this.setData({ toastShow: false })
  },
  openDialog() {
    this.setData({ dialogShow: true })
  },
  closeDialog() {
    this.setData({ dialogShow: false })
  },
  confirmDialog() {
    this.setData({ dialogShow: false })
    wx.showToast({ title: '已确认', icon: 'none' })
  },
  openLoading() {
    this.setData({ loadingShow: true })
    setTimeout(() => this.setData({ loadingShow: false }), 1500)
  },
  openPopup() {
    this.setData({ popupShow: true })
  },
  closePopup() {
    this.setData({ popupShow: false })
  },
  openSheet() {
    this.setData({ sheetShow: true })
  },
  closeSheet() {
    this.setData({ sheetShow: false })
  },
  onSheetSelect(e) {
    this.setData({ sheetShow: false })
    wx.showToast({ title: '选择了: ' + e.detail.action.name, icon: 'none' })
  }
})
