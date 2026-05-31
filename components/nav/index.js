Component({
  options: {
    styleIsolation: 'shared',
  },
  properties: {
    navType: {
      type: String,
      value: 'title',
    },
    titleText: String,
  },
  data: {
    visible: false,
    sidebar: [
      { title: '人像区', category: 'portrait' },
      { title: '萌宠区', category: 'pet' },
    ],
    statusHeight: 0,
  },
  lifetimes: {
    ready() {
      const statusHeight = wx.getWindowInfo().statusBarHeight;
      this.setData({ statusHeight });
    },
  },
  methods: {
    openDrawer() {
      this.setData({
        visible: true,
      });
    },
    closeDrawer() {
      this.setData({ visible: false });
    },
    itemClick(e) {
      const { category, title } = e.detail.item;
      this.setData({ visible: false });
      this.triggerEvent('categorychange', { category, title });
    },

    searchTurn() {
      wx.navigateTo({
        url: `/pages/search/index`,
      });
    },
  },
});
