const COVERS = [
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
];

Page({
  data: {
    cartList: [],
    selectedAll: false,
    totalPrice: '0.00',
    selectedCount: 0,
    recommendList: [],
  },

  onLoad() {
    this.loadCart();
    this.loadRecommend();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ value: 'cart' });
    }
  },

  loadCart() {
    const mock = [
      {
        id: 'g1',
        cover: COVERS[0],
        title: '人像写真套餐 · 资深摄影师',
        spec: '室内 1 小时 / 精修 8 张',
        price: 598,
        count: 1,
        selected: true,
      },
      {
        id: 'g2',
        cover: COVERS[1],
        title: '婚纱跟拍 · 全天',
        spec: '8 小时 / 全部底片 + 精修 30 张',
        price: 2680,
        count: 1,
        selected: false,
      },
      {
        id: 'g3',
        cover: COVERS[2],
        title: '商业产品拍摄',
        spec: '影棚 / 单品 5 张',
        price: 880,
        count: 2,
        selected: false,
      },
    ];
    this.setData({ cartList: mock });
    this.recalc();
  },

  recalc() {
    const { cartList } = this.data;
    let total = 0;
    let count = 0;
    cartList.forEach((item) => {
      if (item.selected) {
        total += item.price * item.count;
        count += item.count;
      }
    });
    this.setData({
      totalPrice: total.toFixed(2),
      selectedCount: count,
      selectedAll: cartList.length > 0 && cartList.every((i) => i.selected),
    });
  },

  onItemSelect(e) {
    const { id } = e.currentTarget.dataset;
    const cartList = this.data.cartList.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item,
    );
    this.setData({ cartList });
    this.recalc();
  },

  onSelectAll() {
    const target = !this.data.selectedAll;
    const cartList = this.data.cartList.map((item) => ({ ...item, selected: target }));
    this.setData({ cartList });
    this.recalc();
  },

  onCountChange(e) {
    const { id } = e.currentTarget.dataset;
    const value = e.detail.value;
    const cartList = this.data.cartList.map((item) =>
      item.id === id ? { ...item, count: value } : item,
    );
    this.setData({ cartList });
    this.recalc();
  },

  onRemove(e) {
    const { id } = e.currentTarget.dataset;
    const cartList = this.data.cartList.filter((item) => item.id !== id);
    this.setData({ cartList });
    this.recalc();
  },

  onCheckout() {
    if (this.data.selectedCount === 0) {
      wx.showToast({ title: '请先选择商品', icon: 'none' });
      return;
    }
    wx.showToast({ title: '结算流程待接入', icon: 'none' });
  },

  loadRecommend() {
    const recommendList = [
      {
        id: 'r1',
        cover: COVERS[3],
        title: '古风汉服外拍 · 资深团队',
        price: 1280,
        sales: 326,
      },
      {
        id: 'r2',
        cover: COVERS[4],
        title: '亲子写真 · 室内棚拍',
        price: 488,
        sales: 1024,
      },
      {
        id: 'r3',
        cover: COVERS[5],
        title: '形象照精修 · 商务定制',
        price: 199,
        sales: 2480,
      },
      {
        id: 'r4',
        cover: COVERS[6],
        title: '街拍胶片体验',
        price: 358,
        sales: 612,
      },
    ];
    this.setData({ recommendList });
  },

  onRecommendTap(e) {
    const { id } = e.currentTarget.dataset;
    wx.showToast({ title: `加入购物车 #${id}(待接入)`, icon: 'none' });
  },
});
