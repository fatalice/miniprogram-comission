const PAGE_SIZE = 6;

const PORTRAIT_POOL = [
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
];

const COVER_POOL = PORTRAIT_POOL;

const TITLE_POOL = [
  '复古港风人像 | 城市夜景',
  '海边日落写真分享',
  '影棚棚拍 - 黑白质感',
  '古风汉服外拍',
  '婚礼跟拍 | 真实记录',
  '街头胶片实验',
  '咖啡馆下午茶人像',
  '工业风男士写真',
];

const AUTHOR_POOL = ['Sean', 'Molly', 'Andrew', 'Kingdom', 'Paige', 'Echo', 'Joy'];

const TAG_POOL = [
  { text: '人像', theme: 'primary' },
  { text: '外景', theme: 'success' },
  { text: '棚拍', theme: 'warning' },
  { text: '古风', theme: 'danger' },
  { text: '婚纱', theme: 'primary' },
];

// 用 id 做种子的伪随机,避免 Math.random 导致下拉刷新前后封面/高度抖动
function pick(pool, seed) {
  return pool[seed % pool.length];
}

function buildPage(page) {
  const start = (page - 1) * PAGE_SIZE;
  return Array.from({ length: PAGE_SIZE }, (_, i) => {
    const id = start + i + 1;
    return {
      id,
      cover: pick(COVER_POOL, id),
      title: pick(TITLE_POOL, id * 3 + 1),
      author: pick(AUTHOR_POOL, id * 5 + 2),
      likes: 30 + ((id * 17) % 400),
      // 瀑布流随机高度,用 id 算稳定值
      coverHeight: 280 + ((id * 47) % 180),
      tags: [pick(TAG_POOL, id)],
    };
  });
}

Page({
  data: {
    activeTab: 'recommend',
    bannerList: [
      {
        id: 'b1',
        image: PORTRAIT_POOL[0],
        title: '人像专场 · 新人立减 100',
      },
      {
        id: 'b2',
        image: PORTRAIT_POOL[2],
        title: '夏日海边写真 限时 8 折',
      },
      {
        id: 'b3',
        image: PORTRAIT_POOL[5],
        title: '婚纱跟拍精选套餐',
      },
      {
        id: 'b4',
        image: PORTRAIT_POOL[1],
        title: '商业拍摄 · 资深团队入驻',
      },
    ],
    bannerImages: [
      PORTRAIT_POOL[0],
      PORTRAIT_POOL[2],
      PORTRAIT_POOL[5],
      PORTRAIT_POOL[1],
    ],
    categories: [
      { key: 'portrait', icon: 'user-1', label: '人像写真' },
      { key: 'commercial', icon: 'camera', label: '商业拍摄' },
      { key: 'wedding', icon: 'heart', label: '婚纱跟拍' },
      { key: 'street', icon: 'map', label: '街拍外景' },
      { key: 'studio', icon: 'image', label: '影棚棚拍' },
    ],
    leftCol: [],
    rightCol: [],
    page: 1,
    hasMore: true,
    loadingMore: false,
    refreshing: false,
    bannerCurrent: 0,
  },

  // 用闭包记录两列累计高度,塞短的那列实现瀑布流
  _colHeight: { left: 0, right: 0 },

  onLoad() {
    this.loadFirstPage();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ value: 'discover' });
    }
  },

  onPullDownRefresh() {
    this.refresh();
  },

  onReachBottom() {
    if (this.data.activeTab !== 'recommend') return;
    this.loadMore();
  },

  loadFirstPage() {
    this._colHeight = { left: 0, right: 0 };
    const items = buildPage(1);
    const { left, right } = this.distribute(items);
    this.setData({
      leftCol: left,
      rightCol: right,
      page: 1,
      hasMore: true,
      loadingMore: false,
    });
  },

  refresh() {
    this.setData({ refreshing: true });
    // 模拟网络延迟,真实接口替换为 request('/discover/feed?page=1')
    setTimeout(() => {
      this.loadFirstPage();
      this.setData({ refreshing: false });
      wx.stopPullDownRefresh();
      wx.showToast({ title: '已刷新', icon: 'none', duration: 800 });
    }, 800);
  },

  loadMore() {
    if (this.data.loadingMore || !this.data.hasMore) return;
    const next = this.data.page + 1;
    this.setData({ loadingMore: true });
    setTimeout(() => {
      // mock 总共加载 4 页就停
      if (next > 4) {
        this.setData({ loadingMore: false, hasMore: false });
        return;
      }
      const items = buildPage(next);
      const { left, right } = this.distribute(items);
      this.setData({
        leftCol: this.data.leftCol.concat(left),
        rightCol: this.data.rightCol.concat(right),
        page: next,
        loadingMore: false,
        hasMore: next < 4,
      });
    }, 600);
  },

  // 把一批新数据按"哪一列累计更短就丢哪一列"分配
  distribute(items) {
    const left = [];
    const right = [];
    items.forEach((item) => {
      const itemHeight = item.coverHeight + 140; // 封面 + 文字区估高
      if (this._colHeight.left <= this._colHeight.right) {
        left.push(item);
        this._colHeight.left += itemHeight;
      } else {
        right.push(item);
        this._colHeight.right += itemHeight;
      }
    });
    return { left, right };
  },

  onCategoryTap(e) {
    const { key } = e.currentTarget.dataset;
    wx.showToast({ title: `分类:${key}(待接入)`, icon: 'none' });
  },

  onFeedTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.showToast({ title: `打开作品 #${id}(待接入)`, icon: 'none' });
  },

  onTabsChange(e) {
    this.setData({ activeTab: e.detail.value });
  },

  onBannerTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.showToast({ title: `打开 banner ${id}(待接入)`, icon: 'none' });
  },

  onBannerChange(e) {
    this.setData({ bannerCurrent: e.detail.current });
  },

  onBannerCurrentTap() {
    const banner = this.data.bannerList[this.data.bannerCurrent];
    if (!banner) return;
    wx.showToast({ title: `打开 ${banner.title}(待接入)`, icon: 'none' });
  },
});
