import request from '~/api/request';
import useToastBehavior from '~/behaviors/useToast';
import {
  ensureUserId,
  getPersonalInfo,
  isLoggedIn,
  loginByAvatarNickname,
  logout,
} from '~/api/profile';

Page({
  behaviors: [useToastBehavior],

  data: {
    isLoad: false,
    service: [],
    personalInfo: {},
    loginVisible: false,
    pendingAvatar: '',
    pendingNickname: '',
    submitting: false,
    gridList: [
      { name: '全部发布', icon: 'root-list', type: 'all', url: '' },
      { name: '审核中', icon: 'search', type: 'progress', url: '' },
      { name: '已发布', icon: 'upload', type: 'published', url: '' },
      { name: '草稿箱', icon: 'file-copy', type: 'draft', url: '' },
    ],

    settingList: [
      { name: '联系客服', icon: 'service', type: 'service' },
      { name: '设置', icon: 'setting', type: 'setting', url: '/pages/setting/index' },
    ],
  },

  onLoad() {
    this.getServiceList();
  },

  async onShow() {
    if (isLoggedIn()) {
      const personalInfo = await this.fetchPersonalInfo();
      this.setData({ isLoad: true, personalInfo });
    } else {
      this.setData({ isLoad: false, personalInfo: {} });
    }
  },

  getServiceList() {
    request('/api/getServiceList').then((res) => {
      const { service } = res.data && res.data.data ? res.data : { service: [] };
      this.setData({ service });
    }).catch(() => {});
  },

  async fetchPersonalInfo() {
    try {
      const res = await getPersonalInfo();
      return (res && res.data) || {};
    } catch {
      return {};
    }
  },

  onLogin() {
    ensureUserId();
    this.setData({
      loginVisible: true,
      pendingAvatar: '',
      pendingNickname: '',
    });
  },

  onLoginPopupClose() {
    this.setData({ loginVisible: false });
  },

  onChooseAvatar(e) {
    const { avatarUrl } = e.detail;
    this.setData({ pendingAvatar: avatarUrl });
  },

  onNicknameInput(e) {
    this.setData({ pendingNickname: e.detail.value });
  },

  async onConfirmLogin() {
    const { pendingAvatar, pendingNickname, submitting } = this.data;
    if (submitting) return;
    if (!pendingAvatar) {
      wx.showToast({ title: '请选择头像', icon: 'none' });
      return;
    }
    if (!pendingNickname || !pendingNickname.trim()) {
      wx.showToast({ title: '请填写昵称', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    wx.showLoading({ title: '登录中...', mask: true });
    try {
      const info = await loginByAvatarNickname({
        avatarTempFilePath: pendingAvatar,
        nickname: pendingNickname.trim(),
      });
      wx.hideLoading();
      this.setData({
        loginVisible: false,
        isLoad: true,
        personalInfo: info,
      });
      wx.showToast({ title: '登录成功', icon: 'success' });
    } catch (err) {
      wx.hideLoading();
      console.error('login failed', err);
      wx.showToast({ title: (err && err.message) || '登录失败', icon: 'none' });
    } finally {
      this.setData({ submitting: false });
    }
  },

  onLogout() {
    logout();
    this.setData({ isLoad: false, personalInfo: {} });
    wx.showToast({ title: '已退出', icon: 'success' });
  },

  onNavigateTo() {
    wx.navigateTo({ url: `/pages/my/info-edit/index` });
  },

  onEleClick(e) {
    const { name, url } = e.currentTarget.dataset.data;
    if (url) return;
    this.onShowToast('#t-toast', name);
  },
});
