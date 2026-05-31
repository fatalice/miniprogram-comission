import request from './request';
import { uploadImage } from './release';

const STORAGE_USER_ID = 'userId';
const STORAGE_TOKEN = 'access_token';

function genUserId() {
  return 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function ensureUserId() {
  let userId = wx.getStorageSync(STORAGE_USER_ID);
  if (!userId) {
    userId = genUserId();
    wx.setStorageSync(STORAGE_USER_ID, userId);
  }
  return userId;
}

export function getCurrentUserId() {
  return wx.getStorageSync(STORAGE_USER_ID) || '';
}

export function isLoggedIn() {
  return !!wx.getStorageSync(STORAGE_TOKEN);
}

export function getPersonalInfo(userId) {
  const id = userId || getCurrentUserId();
  if (!id) return Promise.resolve({ data: { name: '', image: '', city: '', star: '' } });
  return request('/api/genPersonalInfo', 'POST', { userId: id });
}

/**
 * 完成「头像 + 昵称」登录:
 * - 头像 tempFilePath 走 /api/upload 转成 cloud://fileID
 * - 调 /api/savePersonalInfo 入库 + 返回临时 url
 * - 本地写入 access_token 表示已登录
 */
export async function loginByAvatarNickname({ avatarTempFilePath, nickname }) {
  const userId = ensureUserId();

  let avatarFileID = '';
  if (avatarTempFilePath && !avatarTempFilePath.startsWith('http')) {
    const upload = await uploadImage(avatarTempFilePath, { scene: 'avatar', userId });
    avatarFileID = upload.fileID;
  }

  const res = await request('/api/savePersonalInfo', 'POST', {
    userId,
    name: nickname || '微信用户',
    avatarFileID,
  });

  // 简易登录态:有头像/昵称即视为已登录
  wx.setStorageSync(STORAGE_TOKEN, userId);

  return res.data;
}

export function logout() {
  wx.removeStorageSync(STORAGE_TOKEN);
}
