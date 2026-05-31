import { MY_AVATAR, MY_UPLOADED_PHOTOS } from '../images.js';

export default {
  path: '/api/genPersonalInfo',
  data: {
    image: MY_AVATAR,
    name: '小小轩',
    star: '天枰座',
    gender: 0,
    birth: '1994-09-27',
    address: ['440000', '440300'],
    brief: '在你身边，为你设计',
    photos: [
      {
        url: MY_UPLOADED_PHOTOS[0],
        name: 'uploaded1.png',
        type: 'image',
      },
      {
        url: MY_UPLOADED_PHOTOS[1],
        name: 'uploaded2.png',
        type: 'image',
      },
    ],
  },
};
