import type { ChainNode, IndustryChain, Stock } from '../types';

export const industryChains: IndustryChain[] = [
  {
    id: 'ai-hardware',
    name: 'AI硬件',
    nodeIds: [
      'smart-sensors',
      'ai-chip-design',
      'advanced-packaging',
      'ai-server-manufacturing',
      'liquid-cooling',
      'data-center',
      'ai-terminal'
    ]
  }
];

export const chainNodes: ChainNode[] = [
  {
    id: 'smart-sensors',
    name: '智能传感器',
    description: '环境感知与数据采集。',
    stockCodes: ['300782']
  },
  {
    id: 'ai-chip-design',
    name: 'AI芯片设计',
    description: 'GPU/FPGA/ASIC等加速芯片研发。',
    stockCodes: ['688256', '300474', '688008']
  },
  {
    id: 'advanced-packaging',
    name: '先进封装',
    description: '2.5D/3D封装与Chiplet技术。',
    stockCodes: ['002156', '603005', '688981']
  },
  {
    id: 'ai-server-manufacturing',
    name: 'AI服务器制造',
    description: '训练与推理服务器整机交付。',
    stockCodes: ['601138', '000977']
  },
  {
    id: 'liquid-cooling',
    name: '液冷散热',
    description: '液冷/浸没式散热方案。',
    stockCodes: ['300308', '300476']
  },
  {
    id: 'data-center',
    name: '数据中心',
    description: 'IDC基础设施与光模块。',
    stockCodes: ['300308', '600584']
  },
  {
    id: 'ai-terminal',
    name: 'AI终端应用',
    description: 'AI PC、手机、智能驾驶。',
    stockCodes: ['002594', '603986']
  }
];

export const stocks: Stock[] = [
  {
    code: '300782',
    name: '卓胜微',
    summary: '射频前端芯片供应商，覆盖智能终端感知与连接链路。',
    nodeIds: ['smart-sensors'],
    news: [
      { title: '射频前端产品线持续扩展', source: '证券时报', date: '2026-06-18' },
      { title: '公司披露新一代模组进展', source: '财联社', date: '2026-05-29' }
    ]
  },
  {
    code: '688256',
    name: '寒武纪',
    summary: 'AI芯片和基础软件平台公司，聚焦智能计算加速。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '智能芯片需求维持高景气', source: '上海证券报', date: '2026-06-19' },
      { title: '机构关注国产AI算力产业链', source: '财联社', date: '2026-06-03' }
    ]
  },
  {
    code: '300474',
    name: '景嘉微',
    summary: '图形处理芯片设计企业，覆盖GPU相关应用方向。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '图形处理芯片产品迭代推进', source: '证券时报', date: '2026-06-13' },
      { title: '国产GPU生态建设受关注', source: '第一财经', date: '2026-05-22' }
    ]
  },
  {
    code: '688008',
    name: '澜起科技',
    summary: '数据处理和互连芯片供应商，服务高性能计算与服务器场景。',
    nodeIds: ['ai-chip-design'],
    news: [
      { title: '服务器内存接口芯片需求回暖', source: '中国证券报', date: '2026-06-12' },
      { title: 'AI服务器带动互连芯片关注度提升', source: '财联社', date: '2026-05-30' }
    ]
  },
  {
    code: '002156',
    name: '通富微电',
    summary: '集成电路封测企业，布局先进封装与高性能芯片封测。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '先进封装产能建设稳步推进', source: '证券时报', date: '2026-06-11' },
      { title: 'Chiplet产业链热度延续', source: '财联社', date: '2026-05-21' }
    ]
  },
  {
    code: '603005',
    name: '晶方科技',
    summary: '晶圆级封装服务商，覆盖传感器与半导体封装应用。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '封装业务结构持续优化', source: '上海证券报', date: '2026-06-07' },
      { title: '传感器封装需求受终端复苏带动', source: '证券时报', date: '2026-05-18' }
    ]
  },
  {
    code: '688981',
    name: '中芯国际',
    summary: '晶圆代工龙头，支撑国产先进工艺与封装协同生态。',
    nodeIds: ['advanced-packaging'],
    news: [
      { title: '晶圆代工需求结构改善', source: '中国证券报', date: '2026-06-15' },
      { title: '国产半导体供应链关注度提升', source: '财联社', date: '2026-05-27' }
    ]
  },
  {
    code: '601138',
    name: '工业富联',
    summary: 'AI服务器与云计算设备制造商，承接训练与推理服务器整机需求。',
    nodeIds: ['ai-server-manufacturing'],
    news: [
      { title: 'AI服务器业务保持高增长预期', source: '证券时报', date: '2026-06-20' },
      { title: '云计算设备订单能见度提升', source: '财联社', date: '2026-06-02' }
    ]
  },
  {
    code: '000977',
    name: '浪潮信息',
    summary: '服务器整机和解决方案供应商，覆盖AI训练与推理基础设施。',
    nodeIds: ['ai-server-manufacturing'],
    news: [
      { title: 'AI服务器产品矩阵持续完善', source: '上海证券报', date: '2026-06-17' },
      { title: '算力基础设施招标回暖', source: '证券时报', date: '2026-05-25' }
    ]
  },
  {
    code: '300308',
    name: '中际旭创',
    summary: '高速光模块供应商，同时受益于数据中心升级与散热链路配套需求。',
    nodeIds: ['liquid-cooling', 'data-center'],
    news: [
      { title: '高速光模块需求维持强劲', source: '财联社', date: '2026-06-21' },
      { title: '数据中心互连升级推动产业链扩容', source: '中国证券报', date: '2026-06-01' }
    ]
  },
  {
    code: '300476',
    name: '胜宏科技',
    summary: '高端PCB供应商，服务服务器、通信和散热配套电子系统。',
    nodeIds: ['liquid-cooling'],
    news: [
      { title: '高端PCB订单结构改善', source: '证券时报', date: '2026-06-09' },
      { title: 'AI硬件链带动板卡需求', source: '第一财经', date: '2026-05-19' }
    ]
  },
  {
    code: '600584',
    name: '长电科技',
    summary: '封测服务商，覆盖高性能计算、通信与数据中心芯片封测。',
    nodeIds: ['data-center'],
    news: [
      { title: '封测景气度随AI需求修复', source: '上海证券报', date: '2026-06-14' },
      { title: '先进封装业务成为机构关注焦点', source: '财联社', date: '2026-05-23' }
    ]
  },
  {
    code: '002594',
    name: '比亚迪',
    summary: '新能源汽车和智能终端制造企业，覆盖智能驾驶与AI终端应用。',
    nodeIds: ['ai-terminal'],
    news: [
      { title: '智能驾驶功能持续迭代', source: '证券时报', date: '2026-06-16' },
      { title: '终端智能化成为车企竞争重点', source: '第一财经', date: '2026-05-28' }
    ]
  },
  {
    code: '603986',
    name: '兆易创新',
    summary: '存储与MCU芯片供应商，服务AI终端、消费电子和工业控制。',
    nodeIds: ['ai-terminal'],
    news: [
      { title: '存储与MCU需求边际改善', source: '中国证券报', date: '2026-06-10' },
      { title: 'AI终端拉动边缘芯片关注', source: '财联社', date: '2026-05-20' }
    ]
  },
  {
    code: '001389',
    name: '广合科技',
    summary: 'PCB制造企业，服务通信、服务器和工业控制等场景。',
    nodeIds: [],
    news: [
      { title: '服务器PCB产业链热度提升', source: '证券时报', date: '2026-06-08' },
      { title: '公司关注高端应用客户拓展', source: '财联社', date: '2026-05-24' }
    ]
  },
  {
    code: '301511',
    name: '德福科技',
    summary: '电解铜箔供应商，主要服务新能源电池材料链。',
    nodeIds: [],
    news: [
      { title: '铜箔行业供需格局修复', source: '上海证券报', date: '2026-06-05' },
      { title: '新能源材料板块分化延续', source: '第一财经', date: '2026-05-17' }
    ]
  },
  {
    code: '603259',
    name: '药明康德',
    summary: '医药研发服务企业，与本期AI硬件产业链暂无直接节点关联。',
    nodeIds: [],
    news: [
      { title: '医药外包服务需求温和修复', source: '中国证券报', date: '2026-06-04' },
      { title: '创新药产业链关注度回升', source: '证券时报', date: '2026-05-16' }
    ]
  },
  {
    code: '600183',
    name: '生益科技',
    summary: '覆铜板与电子材料供应商，服务通信、服务器和消费电子。',
    nodeIds: [],
    news: [
      { title: '高频高速材料需求受AI服务器拉动', source: '证券时报', date: '2026-06-06' },
      { title: '电子材料景气度边际改善', source: '财联社', date: '2026-05-26' }
    ]
  }
];

export const watchlistCodes: Stock['code'][] = ['001389', '301511', '603259', '002594', '601138', '600183'];
