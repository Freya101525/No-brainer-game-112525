import { FlowerStyle, Agent } from './types';

export const FLOWER_STYLES: Record<string, FlowerStyle> = {
  default: {
    name_en: "Default",
    name_zh: "預設",
    colors: { primary: "#f9f9f9", stroke: "#333", text: "#000" },
    mermaid: "classDef default fill:#f9f9f9,stroke:#333,stroke-width:2px;\nlinkStyle default stroke:#333,stroke-width:2px;"
  },
  sakura: {
    name_en: "Sakura",
    name_zh: "櫻花",
    colors: { primary: "#ffebf0", stroke: "#ff99bb", text: "#d4386c" },
    mermaid: "classDef sakura fill:#ffebf0,stroke:#ff99bb,stroke-width:3px,color:#d4386c;\nlinkStyle default stroke:#ff99bb,stroke-width:3px;"
  },
  rose: {
    name_en: "Rose",
    name_zh: "玫瑰",
    colors: { primary: "#fff1f0", stroke: "#ff1744", text: "#c62828" },
    mermaid: "classDef rose fill:#fff1f0,stroke:#ff1744,stroke-width:3px,color:#c62828;\nlinkStyle default stroke:#ff1744,stroke-width:3px;"
  },
  lotus: {
    name_en: "Lotus",
    name_zh: "蓮花",
    colors: { primary: "#f3e5f5", stroke: "#ab47bc", text: "#6a1b9a" },
    mermaid: "classDef lotus fill:#f3e5f5,stroke:#ab47bc,stroke-width:3px,color:#6a1b9a;\nlinkStyle default stroke:#ab47bc,stroke-width:3px;"
  },
  sunflower: {
    name_en: "Sunflower",
    name_zh: "向日葵",
    colors: { primary: "#fff9c4", stroke: "#ffa000", text: "#f57c00" },
    mermaid: "classDef sunflower fill:#fff9c4,stroke:#ffa000,stroke-width:3px,color:#f57c00;\nlinkStyle default stroke:#ffa000,stroke-width:3px;"
  },
  lavender: {
    name_en: "Lavender",
    name_zh: "薰衣草",
    colors: { primary: "#ede7f6", stroke: "#7e57c2", text: "#512da8" },
    mermaid: "classDef lavender fill:#ede7f6,stroke:#7e57c2,stroke-width:3px,color:#512da8;\nlinkStyle default stroke:#7e57c2,stroke-width:3px;"
  },
  hibiscus: {
    name_en: "Hibiscus",
    name_zh: "扶桑花",
    colors: { primary: "#fce4ec", stroke: "#ec407a", text: "#c2185b" },
    mermaid: "classDef hibiscus fill:#fce4ec,stroke:#ec407a,stroke-width:3px,color:#c2185b;\nlinkStyle default stroke:#ec407a,stroke-width:3px;"
  },
  cherry_blossom: {
    name_en: "Cherry Blossom",
    name_zh: "櫻花粉",
    colors: { primary: "#ffeef8", stroke: "#ff80ab", text: "#f50057" },
    mermaid: "classDef cherry fill:#ffeef8,stroke:#ff80ab,stroke-width:3px,color:#f50057;\nlinkStyle default stroke:#ff80ab,stroke-width:3px;"
  },
  peony: {
    name_en: "Peony",
    name_zh: "牡丹",
    colors: { primary: "#fde9f3", stroke: "#d81b60", text: "#ad1457" },
    mermaid: "classDef peony fill:#fde9f3,stroke:#d81b60,stroke-width:3px,color:#ad1457;\nlinkStyle default stroke:#d81b60,stroke-width:3px;"
  },
  orchid: {
    name_en: "Orchid",
    name_zh: "蘭花",
    colors: { primary: "#f3e5f5", stroke: "#ba68c8", text: "#8e24aa" },
    mermaid: "classDef orchid fill:#f3e5f5,stroke:#ba68c8,stroke-width:3px,color:#8e24aa;\nlinkStyle default stroke:#ba68c8,stroke-width:3px;"
  }
};

export const AGENTS: Agent[] = [
  { name: "Regulation Analyst", model: "gemini-1.5-pro", description: "Analyzes legal texts", provider: "Google", enabled: true },
  { name: "Flow Architect", model: "gpt-4-turbo", description: "Designs system architecture", provider: "OpenAI", enabled: true },
  { name: "Compliance Officer", model: "claude-3-opus", description: "Checks for compliance gaps", provider: "Anthropic", enabled: true },
  { name: "Data Tracer", model: "gemini-1.5-flash", description: "Maps data flow points", provider: "Google", enabled: true },
];

export const FOLLOW_UP_QUESTIONS = [
  "1. 美國FDA的UDI系統與歐盟EUDAMED在資料流向上的最大差異是什麼？",
  "2. IMDRF的UDI指引對亞洲國家有約束力嗎？實際採用率如何？",
  "3. 台灣目前醫療器材來源流向管理規範與國際差距在哪？",
  "4. 韓國MFDS的UDI實施進度與強制時程為何？",
  "5. 新加坡HSA的GUDID資料提交要求與美國有何不同？",
  "6. 中國NMPA的UDI第二階段（2024-2026）涵蓋哪些風險等級器材？",
  "7. 澳洲TGA是否要求本地代理商負責UDI資料上傳？",
  "8. 目前各國UDI資料庫是否已相互串聯或有互通計畫？",
  "9. 台灣若要導入UDI，建議先從Class幾開始？",
  "10. 各國對植入式醫療器材的來源流向追蹤有何特殊要求？",
  "11. 歐盟MDR Annex VI的UDI-DI與PI結構與美國有何差異？",
  "12. 日本PMDA的UDI規範與IMDRF一致性程度？",
  "13. 目前國際上是否有成功的UDI區塊鏈應用案例？",
  "14. 台灣醫療器材商業同業公會對UDI的立場為何？",
  "15. 各國UDI資料庫的公開程度比較（公開/部分公開/不公開）？",
  "16. 未來GS1與HIBC兩大標準是否會統一？",
  "17. 低風險醫療器材（Class I）是否也有UDI強制要求？各國差異？",
  "18. UDI系統對醫療器材召回效率的實證提升數據？",
  "19. 台灣衛福部食藥署目前UDI試辦計畫進度如何？",
  "20. 若要向立法院提案修法導入UDI，建議優先參採哪一國模式？"
];

export const SAMPLE_TEXT = `國際醫療器材來源流向管理現況研究：
(1) 蒐集美國、歐盟、澳洲、中國大陸、韓國、新加坡及國際醫療器材法規調合組織醫療器材來源流向暨單一識別之法規、執行情形及相關應用。
(2) 分析比較各國管理法規異同。
(3) 完成各國法規/指引摘要及我國相關指引參採建議。`;

export const TRANSLATIONS = {
  English: {
    title: "🌸 Agentic Medical Device Traceability Flowchart Generator",
    dashboard: "Dashboard",
    games: "Arcade Games",
    upload: "📤 Upload Document",
    preview: "📄 Document Preview",
    gen_flow: "✨ Generate Flowchart",
    edit_flow: "✏️ Edit Flowchart",
    styles: "🎨 Flowchart Style",
    agents: "🤖 Select Analysis Agents",
    prompt: "💬 Custom Prompt",
    gen: "🚀 Generate with Agents",
    credits: "Credits",
    play: "Play",
    spin: "SPIN",
    jackpot: "JACKPOT",
    try_again: "Try Again",
  },
  "繁體中文": {
    title: "🌸 醫療器材來源流向 Agentic 流程圖產生器",
    dashboard: "儀表板",
    games: "休閒遊戲",
    upload: "📤 上傳文件",
    preview: "📄 文件預覽",
    gen_flow: "✨ 產生流程圖",
    edit_flow: "✏️ 編輯流程圖",
    styles: "🎨 流程圖風格",
    agents: "🤖 選擇分析 Agents",
    prompt: "💬 自訂提示詞",
    gen: "🚀 使用 Agents 產生",
    credits: "遊戲代幣",
    play: "遊玩",
    spin: "旋轉",
    jackpot: "大獎",
    try_again: "再試一次",
  }
};