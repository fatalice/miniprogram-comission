// 集中管理 mock 用到的网络图片(Unsplash 人像图)。
// 真机预览前需要在小程序后台把 https://images.unsplash.com 加到「downloadFile 合法域名」。
// 开发者工具调试时,在「详情 → 本地设置」勾选「不校验合法域名...」。

const u = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// 女性人像
export const FEMALE_PORTRAITS = [
  u('photo-1494790108377-be9c29b29330'),
  u('photo-1438761681033-6461ffad8d80'),
  u('photo-1534528741775-53994a69daeb'),
  u('photo-1517841905240-472988babdf9'),
  u('photo-1531746020798-e6953c6e8e04'),
  u('photo-1488426862026-3ee34a7d66df'),
];

// 男性人像
export const MALE_PORTRAITS = [
  u('photo-1500648767791-00dcc994a43e'),
  u('photo-1506794778202-cad84cf45f1d'),
  u('photo-1539571696357-5a69c17a67c6'),
  u('photo-1507003211169-0a1dd7228f2d'),
  u('photo-1599566150163-29194dcaad36'),
  u('photo-1492562080023-ab3db95bfbce'),
];

// 首页卡片用大图(竖向人像)
export const HOME_CARDS = [
  u('photo-1531123897727-8f129e1688ce'),    // 美女艺术写真
  u('photo-1524504388940-b1c1722653e1'),    // 帅气男生
  u('photo-1488426862026-3ee34a7d66df'),    // 时尚女生
  u('photo-1463453091185-61582044d556'),    // 男生写真
  u('photo-1529626455594-4ff0802cfb7e'),    // 时尚女生
];

// 首页轮播
export const HOME_SWIPERS = [
  u('photo-1521572163474-6864f9cf17ab', 1080),
  u('photo-1469334031218-e382a71b716b', 1080),
  u('photo-1487412720507-e7ab37603c6f', 1080),
  u('photo-1483985988355-763728e1935b', 1080),
  u('photo-1503342217505-b0a15ec3261c', 1080),
  u('photo-1519699047748-de8e457a634e', 1080),
];

// 我的-头像
export const MY_AVATAR = u('photo-1438761681033-6461ffad8d80', 400);

// 我的-导航背景
export const MY_NAV_BG = u('photo-1503264116251-35a269479413', 1080);

// 我的-上传作品图
export const MY_UPLOADED_PHOTOS = [
  u('photo-1488426862026-3ee34a7d66df'),
  u('photo-1531123897727-8f129e1688ce'),
];
