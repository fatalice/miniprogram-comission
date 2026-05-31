// pages/release/index.js
import { uploadImage, submitRelease } from '~/api/release';

Page({
  data: {
    originFiles: [],
    gridConfig: {
      column: 4,
      width: 160,
      height: 160,
    },
    config: {
      count: 1,
    },
    tags: ['AI绘画', '版权素材', '原创', '风格灵动'],
    desc: '',
    selectedTags: ['AI绘画'],
    location: null,
    submitting: false,
  },
  handleSuccess(e) {
    const { files } = e.detail;
    this.setData({ originFiles: files });
  },
  handleRemove(e) {
    const { index } = e.detail;
    const { originFiles } = this.data;
    originFiles.splice(index, 1);
    this.setData({ originFiles });
  },
  handleDescChange(e) {
    this.setData({ desc: e.detail.value });
  },
  handleTagChange(e) {
    const { tag } = e.currentTarget.dataset;
    const { checked } = e.detail;
    const set = new Set(this.data.selectedTags);
    if (checked) set.add(tag);
    else set.delete(tag);
    this.setData({ selectedTags: [...set] });
  },
  gotoMap() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          location: { latitude: res.latitude, longitude: res.longitude },
        });
        wx.showToast({ title: '位置已获取', icon: 'success' });
      },
      fail: () => {
        wx.showToast({ title: '获取位置失败', icon: 'none' });
      },
    });
  },
  async _doSubmit(isDraft) {
    if (this.data.submitting) return;
    const { originFiles, desc, selectedTags, location } = this.data;
    if (!isDraft && originFiles.length === 0) {
      wx.showToast({ title: '请至少上传一张图片', icon: 'none' });
      return;
    }
    if (!isDraft && !desc.trim()) {
      wx.showToast({ title: '请填写描述', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    wx.showLoading({ title: isDraft ? '保存中...' : '发布中...', mask: true });

    try {
      const fileIDs = [];
      for (const file of originFiles) {
        if (file.fileID) {
          fileIDs.push(file.fileID);
          continue;
        }
        const path = file.url || file.tempFilePath;
        if (!path || path.startsWith('/static/')) continue;
        const res = await uploadImage(path, { scene: isDraft ? 'draft' : 'release' });
        fileIDs.push(res.fileID);
      }

      await submitRelease({
        fileIDs,
        desc,
        tags: selectedTags,
        location,
        isDraft,
      });

      wx.hideLoading();
      wx.showToast({ title: isDraft ? '已保存草稿' : '发布成功', icon: 'success' });
      setTimeout(() => {
        wx.reLaunch({
          url: `/pages/home/index?oper=${isDraft ? 'save' : 'release'}`,
        });
      }, 800);
    } catch (err) {
      console.error('release submit failed', err);
      wx.hideLoading();
      wx.showToast({ title: err.message || '提交失败', icon: 'none' });
    } finally {
      this.setData({ submitting: false });
    }
  },
  saveDraft() {
    this._doSubmit(true);
  },
  release() {
    this._doSubmit(false);
  },
});
