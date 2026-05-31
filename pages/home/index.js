import Message from 'tdesign-miniprogram/message/index';
import request from '~/api/request';

// 获取应用实例
// const app = getApp()

Page({
  data: {
    enable: false,
    swiperList: [],
    swiperCurrent: 0,
    cardInfo: [],
    // 发布
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    canIUseGetUserProfile: false,
    canIUseOpenData: wx.canIUse('open-data.type.userAvatarUrl') && wx.canIUse('open-data.type.userNickName'), // 如需尝试获取用户信息可改为false
  },
  // 生命周期
  async onReady() {
    const [cardRes, swiperRes] = await Promise.all([
      request('/home/cards'),
      request('/home/swipers'),
    ]);

    this.setData({
      cardInfo: cardRes.data,
      photographerCardInfo: [...cardRes.data].reverse(),
      focusCardInfo: cardRes.data.slice(0, 3),
      swiperList: swiperRes.data,
    });
  },
  onLoad(option) {
    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true,
      });
    }
    if (option.oper) {
      let content = '';
      if (option.oper === 'release') {
        content = '发布成功';
      } else if (option.oper === 'save') {
        content = '保存成功';
      }
      this.showOperMsg(content);
    }
  },
  onRefresh() {
    this.refresh();
  },
  async refresh() {
    this.setData({
      enable: true,
    });
    const [cardRes, swiperRes] = await Promise.all([
      request('/home/cards'),
      request('/home/swipers'),
    ]);

    setTimeout(() => {
      this.setData({
        enable: false,
        cardInfo: cardRes.data,
        photographerCardInfo: [...cardRes.data].reverse(),
        focusCardInfo: cardRes.data.slice(0, 3),
        swiperList: swiperRes.data,
      });
    }, 1500);
  },
  showOperMsg(content) {
    Message.success({
      context: this,
      offset: [120, 32],
      duration: 4000,
      content,
    });
  },
  goRelease() {
    wx.navigateTo({
      url: '/pages/release/index',
    });
  },

  onCardTap(e) {
    const item = e.currentTarget.dataset.item || {};
    console.log('[home] onCardTap', item.desc);
    wx.navigateTo({
      url: '/pages/detail/index',
      success: (res) => {
        res.eventChannel.emit('detailData', {
          url: item.url,
          desc: item.desc,
          tags: item.tags,
        });
      },
      fail: (err) => {
        console.error('[home] navigateTo fail', err);
        wx.showToast({ title: err.errMsg || '跳转失败', icon: 'none' });
      },
    });
  },

  onSwiperChange(e) {
    this.setData({ swiperCurrent: e.detail.current });
  },

  onSwiperTap() {
    const url = this.data.swiperList[this.data.swiperCurrent];
    if (!url) return;
    wx.navigateTo({
      url: '/pages/detail/index',
      success: (res) => {
        res.eventChannel.emit('detailData', {
          url,
          desc: '精选作品',
          tags: [{ text: '推荐', theme: 'primary' }],
        });
      },
      fail: (err) => {
        wx.showToast({ title: err.errMsg || '跳转失败', icon: 'none' });
      },
    });
  },
});
