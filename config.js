const isMock = true;

export default {
  isMock,
  // mock 模式下走 wx.request 拦截,需要相对路径才能命中 mock 注册的 path
  baseUrl: isMock ? '' : 'https://fataliceenv-263922-4-1306538107.sh.run.tcloudbase.com',
};
