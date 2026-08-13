Page({
  data: {
    inputValue: '',
    textareaValue: '',
    checked: true,
    stepperValue: 1,
    radioValue: 'a',
    checkboxValue: true,
    sliderValue: 40,
    rateValue: 4
  },
  onInput(e) {
    this.setData({ inputValue: e.detail })
  },
  onTextarea(e) {
    this.setData({ textareaValue: e.detail })
  },
  onSwitch(e) {
    this.setData({ checked: e.detail })
  },
  onStepper(e) {
    this.setData({ stepperValue: e.detail })
  },
  onRadio(e) {
    this.setData({ radioValue: e.detail })
  },
  onCheckbox(e) {
    this.setData({ checkboxValue: e.detail })
  },
  onSlider(e) {
    this.setData({ sliderValue: e.detail })
  },
  onRate(e) {
    this.setData({ rateValue: e.detail })
  },
  onSearch(e) {
    wx.showToast({ title: '搜索: ' + e.detail, icon: 'none' })
  }
})
