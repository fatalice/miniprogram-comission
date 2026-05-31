Page({
  data: {
    url: '',
    desc: '',
    tags: [],
  },
  onLoad(options) {
    const eventChannel = this.getOpenerEventChannel && this.getOpenerEventChannel();
    if (eventChannel && eventChannel.on) {
      eventChannel.on('detailData', (data) => {
        const { url = '', desc = '', tags = [] } = data || {};
        this.setData({ url, desc, tags });
        if (desc) wx.setNavigationBarTitle({ title: desc });
      });
    }

    if (options && options.url) {
      const url = decodeURIComponent(options.url);
      const desc = decodeURIComponent(options.desc || '');
      let tags = [];
      if (options.tags) {
        try {
          tags = JSON.parse(decodeURIComponent(options.tags));
        } catch (e) {
          tags = [];
        }
      }
      this.setData({ url, desc, tags });
      if (desc) wx.setNavigationBarTitle({ title: desc });
    }
  },
  onContact() {
    wx.showToast({ title: '联系作者', icon: 'none' });
  },
  onCommission() {
    wx.showToast({ title: '立即委托', icon: 'none' });
  },
});
