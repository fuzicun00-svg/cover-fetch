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
      url: 'http://127.0.0.1:8003/commit-gnadd',
      method: 'POST',
      data: {
        link: this.data.link
      },
      success: (res) => {
        console.log('Response:', res)
        console.log('res.data type:', typeof res.data)
        console.log('res.data content:', res.data)
        
        let displayText = res.data
        if (typeof res.data === 'string') {
          try {
            displayText = JSON.stringify(JSON.parse(res.data), null, 2)
          } catch (e) {
            displayText = res.data
          }
        } else if (typeof res.data === 'object' && res.data !== null) {
          displayText = JSON.stringify(res.data, null, 2)
        }
        
        this.setData({
          result: displayText,
          loading: false
        })
      },
      fail: (err) => {
        console.error('Request failed:', err)
        this.setData({
          error: '连接失败：' + (err?.errMsg || JSON.stringify(err)),
          loading: false
        })
      }
    })
  }
})