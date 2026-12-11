Page({
  data: {
    link: '',
    loading: false,
    result: null,
    error: null
  },

  onLoad() {
    // 页面加载
    console.log('Index page loaded')
  },

  onInputLink(e) {
    this.setData({
      link: e.detail.value
    })
  },

  onParseLink() {
    if (!this.data.link.trim()) {
      wx.showToast({
        title: '请输入链接',
        icon: 'none'
      })
      return
    }

    this.setData({ loading: true, error: null })

    // 调用后端 API
    wx.request({
      url: 'http://127.0.0.1:8003/ping',
      method: 'GET',
      success: (res) => {
        console.log('Ping success:', res)
        this.setData({
          result: JSON.stringify(res.data, null, 2),
          loading: false
        })
      },
      fail: (err) => {
        console.error('Ping failed:', err)
        this.setData({
          error: '连接失败：' + (err?.errMsg || JSON.stringify(err)),
          loading: false
        })
      }
    })
  }
})
