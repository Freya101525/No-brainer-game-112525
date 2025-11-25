export interface FlowerStyle {
  name_en: string;
  name_zh: string;
  colors: {
    primary: string;
    stroke: string;
    text: string;
  };
  mermaid: string;
}

export interface Agent {
  name: string;
  model: string;
  description: string;
  provider: string;
  enabled: boolean;
}

export interface LogEntry {
  time: string;
  message: string;
  status: 'info' | 'success' | 'error';
}

export type Tab = 'dashboard' | 'flowchart' | 'games';

export interface AppState {
  theme: 'Light' | 'Dark';
  lang: 'English' | '繁體中文';
  activeTab: Tab;
  credits: number;
}