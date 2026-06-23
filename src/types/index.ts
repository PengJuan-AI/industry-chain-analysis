export type IndustryChain = {
  id: string;
  name: string;
  nodeIds: string[];
};

export type ChainNode = {
  id: string;
  name: string;
  description: string;
  stockCodes: string[];
};

export type StockNews = {
  title: string;
  source: string;
  date: string;
};

export type Stock = {
  code: string;
  name: string;
  summary: string;
  nodeIds: string[];
  news: StockNews[];
};
