import type { Locale } from '@/lib/i18n'

export type CertificateCategory = 'patent' | 'copyright' | 'trademark'

export type CertificateItem = {
  id: string
  category: CertificateCategory
  imageUrl: string
  width: number
  height: number
  title: Record<Locale, string>
  numberLabel: Record<Locale, string>
  numberValue: string
  secondaryNumber?: Record<Locale, string>
  issuedDate: string
  validUntil?: string
  authority: Record<Locale, string>
  scope?: Record<Locale, string>
}

const R2_BASE = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/jufauto/patents'

const CNIPA: Record<Locale, string> = {
  en: 'China National Intellectual Property Administration (CNIPA)',
  'zh-CN': '中华人民共和国国家知识产权局',
}

const NCAC: Record<Locale, string> = {
  en: 'National Copyright Administration of China (NCAC)',
  'zh-CN': '中华人民共和国国家版权局',
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'patent-01-utility-model',
    category: 'patent',
    imageUrl: `${R2_BASE}/patent-01-utility-model.webp`,
    width: 1262,
    height: 1800,
    title: {
      en: 'Right-Angle High-Frequency Welding Machine',
      'zh-CN': '直角高频焊接机（实用新型专利）',
    },
    numberLabel: { en: 'Patent No.', 'zh-CN': '专利号' },
    numberValue: 'ZL 2017 2 0058351.7',
    secondaryNumber: {
      en: 'Certificate No. 6372794',
      'zh-CN': '证书号第6372794号',
    },
    issuedDate: '2017-08-11',
    authority: CNIPA,
    scope: {
      en: 'Utility Model Patent · Application Date: 2017-01-17',
      'zh-CN': '实用新型专利 · 申请日：2017-01-17',
    },
  },
  {
    id: 'sc-11-jiufeng-auto-test-v2',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-11-jiufeng-auto-test-v2.webp`,
    width: 1391,
    height: 1800,
    title: {
      en: 'JUFTECH Automated Testing Software V2.0',
      'zh-CN': '九峰自动化测试软件 V2.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2022SR1138010',
    secondaryNumber: {
      en: 'Certificate No. 10092209',
      'zh-CN': '软著登字第10092209号',
    },
    issuedDate: '2022-08-15',
    authority: NCAC,
  },
  {
    id: 'sc-12-eshifter-eol-test-v1',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-12-eshifter-eol-test-v1.webp`,
    width: 1391,
    height: 1800,
    title: {
      en: 'Electronic Shifter Heat Exchanger EOL Testing Software V1.0',
      'zh-CN': '电子档换热器EOL测试软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2022SR1138011',
    secondaryNumber: {
      en: 'Certificate No. 10092210',
      'zh-CN': '软著登字第10092210号',
    },
    issuedDate: '2022-08-15',
    authority: NCAC,
  },
  {
    id: 'sc-05-motion-lv-control',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-05-motion-lv-control.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Motion-Control-Based Intelligent Control System for Low-Voltage Power Distribution Equipment V1.0',
      'zh-CN': '基于运动控制的低压配电装置智能控制系统 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1901320',
    secondaryNumber: {
      en: 'Certificate No. 6706449',
      'zh-CN': '软著登字第6706449号',
    },
    issuedDate: '2020-12-28',
    authority: NCAC,
  },
  {
    id: 'sc-03-plc-lv-control',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-03-plc-lv-control.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'PLC-Based Integrated Management & Control System for Low-Voltage Power Distribution Equipment V1.0',
      'zh-CN': '基于PLC的低压配电装置综合管控系统 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1900881',
    secondaryNumber: {
      en: 'Certificate No. 6706010',
      'zh-CN': '软著登字第6706010号',
    },
    issuedDate: '2020-12-28',
    authority: NCAC,
  },
  {
    id: 'sc-01-lv-param-optimization',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-01-lv-param-optimization.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Intelligent Parameter Optimization & Configuration Management System for Low-Voltage Power Distribution Equipment V1.0',
      'zh-CN': '低压配电装置参数智能优化配置管理系统 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1896913',
    secondaryNumber: {
      en: 'Certificate No. 6702042',
      'zh-CN': '软著登字第6702042号',
    },
    issuedDate: '2020-12-25',
    authority: NCAC,
  },
  {
    id: 'sc-02-lv-embedded-control',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-02-lv-embedded-control.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Intelligent Embedded Control Software for Low-Voltage Power Distribution Equipment V1.0',
      'zh-CN': '低压配电装置智能化嵌入式控制软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1886166',
    secondaryNumber: {
      en: 'Certificate No. 6691295',
      'zh-CN': '软著登字第6691295号',
    },
    issuedDate: '2020-12-24',
    authority: NCAC,
  },
  {
    id: 'sc-04-iot-lv-remote-control',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-04-iot-lv-remote-control.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'IoT-Based Intelligent Remote Control System for Low-Voltage Power Distribution Equipment V1.0',
      'zh-CN': '基于物联网的低压配电装置智能远程控制系统 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1873457',
    secondaryNumber: {
      en: 'Certificate No. 6676459',
      'zh-CN': '软著登字第6676459号',
    },
    issuedDate: '2020-12-22',
    authority: NCAC,
  },
  {
    id: 'sc-06-manual-shifter-test',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-06-manual-shifter-test.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Manual Shifter Force-Displacement Testing Equipment Software V1.0',
      'zh-CN': '手动换挡器力位移测试设备软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1780984',
    secondaryNumber: {
      en: 'Certificate No. 6583986',
      'zh-CN': '软著登字第6583986号',
    },
    issuedDate: '2020-12-10',
    authority: NCAC,
  },
  {
    id: 'sc-10-eshifter-gear-press-test',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-10-eshifter-gear-press-test.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Electronic Shifter Sector Gear Press-Fit Force-Displacement Testing Equipment Software V1.0',
      'zh-CN': '电子换挡器扇齿轮压装力位移测试设备软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1770486',
    secondaryNumber: {
      en: 'Certificate No. 6573488',
      'zh-CN': '软著登字第6573488号',
    },
    issuedDate: '2020-12-09',
    authority: NCAC,
  },
  {
    id: 'sc-09-eshifter-leak-test',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-09-eshifter-leak-test.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Electronic Shifter Housing Leak Testing Equipment Software V1.0',
      'zh-CN': '电子换挡器外壳泄露测试设备软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1769160',
    secondaryNumber: {
      en: 'Certificate No. 6572162',
      'zh-CN': '软著登字第6572162号',
    },
    issuedDate: '2020-12-09',
    authority: NCAC,
  },
  {
    id: 'sc-07-door-handle-test',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-07-door-handle-test.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Automotive Door Handle Testing Equipment Software V1.0',
      'zh-CN': '汽车门把手测试设备软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1761267',
    secondaryNumber: {
      en: 'Certificate No. 6562239',
      'zh-CN': '软著登字第6562239号',
    },
    issuedDate: '2020-12-08',
    authority: NCAC,
  },
  {
    id: 'sc-08-auto-parts-traceability',
    category: 'copyright',
    imageUrl: `${R2_BASE}/sc-08-auto-parts-traceability.webp`,
    width: 1392,
    height: 1800,
    title: {
      en: 'Automotive Parts Assembly, Testing & Production Traceability System Software V1.0',
      'zh-CN': '汽车零部件组装测试生产追溯系统软件 V1.0',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '登记号' },
    numberValue: '2020SR1744705',
    secondaryNumber: {
      en: 'Certificate No. 6545677',
      'zh-CN': '软著登字第6545677号',
    },
    issuedDate: '2020-12-07',
    authority: NCAC,
  },
  {
    id: 'tm-01-juf-class7',
    category: 'trademark',
    imageUrl: `${R2_BASE}/tm-01-juf-class7.webp`,
    width: 1266,
    height: 1800,
    title: {
      en: '"JUF" Registered Trademark (Nice Class 7)',
      'zh-CN': '“JUF”商标注册证（第7类）',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '商标注册号' },
    numberValue: '51434921',
    issuedDate: '2021-10-28',
    validUntil: '2031-10-27',
    authority: CNIPA,
    scope: {
      en: 'Class 7: Industrial manipulators, industrial robots, electronic industry equipment, pneumatic welding equipment, precision machining machines and machine tools.',
      'zh-CN': '第7类：自动操作机（机械手）、工业机器人、电子工业设备、气动焊接设备、精加工机器、金属加工机械及机床等。',
    },
  },
  {
    id: 'tm-02-jiufeng-class7',
    category: 'trademark',
    imageUrl: `${R2_BASE}/tm-02-jiufeng-class7.webp`,
    width: 1266,
    height: 1800,
    title: {
      en: '"JIUFENG" Registered Trademark (Nice Class 7)',
      'zh-CN': '“九峰”商标注册证（第7类）',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '商标注册号' },
    numberValue: '52559735',
    issuedDate: '2021-11-07',
    validUntil: '2031-11-06',
    authority: CNIPA,
    scope: {
      en: 'Class 7: Electric screwdrivers, electric welding equipment, packaging machinery, stacking machines, pharmaceutical processing machinery and printing machines.',
      'zh-CN': '第7类：电动螺丝刀、电焊接设备、包装机械、堆垛机器、制药加工工业机器及印刷机器等。',
    },
  },
  {
    id: 'tm-03-hexu-class7',
    category: 'trademark',
    imageUrl: `${R2_BASE}/tm-03-hexu-class7.webp`,
    width: 1266,
    height: 1800,
    title: {
      en: '"HEXU" Registered Trademark (Nice Class 7)',
      'zh-CN': '“禾序”商标注册证（第7类）',
    },
    numberLabel: { en: 'Registration No.', 'zh-CN': '商标注册号' },
    numberValue: '52536474',
    issuedDate: '2021-08-28',
    validUntil: '2031-08-27',
    authority: CNIPA,
    scope: {
      en: 'Class 7: Precision machining machines, battery industry specialized machinery, injection molding machines, foundry machinery and industrial equipment.',
      'zh-CN': '第7类：精加工机器、蓄电池工业专用机械、注塑机、铸造机械、静电消除器及工业设备等。',
    },
  },
]
