import request from './request';

/**
 * 上传单张图片到云端
 * @param {string} tempFilePath wx.chooseMedia 返回的临时路径
 * @param {object} opts { scene, userId }
 * @returns {Promise<{fileID, url, cloudPath, size}>}
 */
export function uploadImage(tempFilePath, opts = {}) {
  return new Promise((resolve, reject) => {
    const fs = wx.getFileSystemManager();
    fs.readFile({
      filePath: tempFilePath,
      encoding: 'base64',
      success: ({ data }) => {
        const filename = tempFilePath.split('/').pop() || `img-${Date.now()}.jpg`;
        request('/api/upload', 'POST', {
          filename,
          data,
          scene: opts.scene || 'release',
          userId: opts.userId || wx.getStorageSync('userId') || 'anon',
        })
          .then((res) => resolve(res.data))
          .catch(reject);
      },
      fail: reject,
    });
  });
}

/**
 * 提交发布
 * @param {object} payload { fileIDs, desc, tags, location, isDraft }
 */
export function submitRelease(payload) {
  return request('/api/release', 'POST', {
    userId: wx.getStorageSync('userId') || 'anon',
    ...payload,
  });
}
