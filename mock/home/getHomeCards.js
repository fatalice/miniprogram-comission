import { HOME_CARDS } from '../images.js';

export default {
  path: '/home/cards',
  data: [
    {
      url: HOME_CARDS[0],
      desc: '清新少女写真',
      tags: [
        { text: '人像摄影', theme: 'primary' },
        { text: '约拍', theme: 'success' },
      ],
    },
    {
      url: HOME_CARDS[1],
      desc: '阳光帅气男生',
      tags: [
        { text: '型男', theme: 'primary' },
        { text: '街拍', theme: 'success' },
      ],
    },
    {
      url: HOME_CARDS[2],
      desc: '时尚气质美女',
      tags: [
        { text: '时尚', theme: 'primary' },
        { text: '商业大片', theme: 'success' },
      ],
    },
    {
      url: HOME_CARDS[3],
      desc: '复古胶片风男生',
      tags: [
        { text: '复古', theme: 'primary' },
        { text: '胶片', theme: 'success' },
      ],
    },
    {
      url: HOME_CARDS[4],
      desc: '都市丽人',
      tags: [
        { text: '都市', theme: 'primary' },
        { text: '人像', theme: 'success' },
      ],
    },
  ],
};
