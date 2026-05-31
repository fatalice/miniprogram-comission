import config from '~/config';

const { baseUrl } = config;
const delay = config.isMock ? 500 : 0;
function request(url, method = 'GET', data = {}) {
  const header = {
    'content-type': 'application/json',
    // 有其他content-type需求加点逻辑判断处理即可
  };
  // 获取token，有就丢进请求头
  const tokenString = wx.getStorageSync('access_token');
  if (tokenString) {
    header.Authorization = `Bearer ${tokenString}`;
  }
  return new Promise((resolve, reject) => {
    wx.request({
      url: baseUrl + url,
      method,
      data,
      dataType: 'json', // 微信官方文档中介绍会对数据进行一次JSON.parse
      header,
      success(res) {
        setTimeout(() => {
          // mock 模式下,mock.js 直接返回业务体 { code, data, ... };真实请求 res 是 { statusCode, data, header }
          const isMockShape = config.isMock && res && typeof res.code !== 'undefined';
          const httpOk = res && res.statusCode >= 200 && res.statusCode < 300;
          if (isMockShape) {
            res.code === 200 ? resolve(res) : reject(res);
          } else if (httpOk) {
            const body = res.data;
            if (body && typeof body === 'object' && typeof body.code !== 'undefined' && body.code !== 200) {
              reject(body);
            } else {
              resolve(body);
            }
          } else {
            reject(res);
          }
        }, delay);
      },
      fail(err) {
        setTimeout(() => {
          // 断网、服务器挂了都会fail回调，直接reject即可
          reject(err);
        }, delay);
      },
    });
  });
}

// 导出请求和服务地址
export default request;
