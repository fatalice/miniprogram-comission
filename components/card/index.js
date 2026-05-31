Component({
  properties: {
    url: String,
    desc: String,
    tags: Array,
  },
  data: {},
  methods: {
    onTap() {
      const { url, desc } = this.data;
      console.log('[card] onTap', desc, (url || '').slice(0, 60));
      // 不在组件内 navigateTo,交给外层页面处理(避免重复跳转被吞)
    },
  },
});
