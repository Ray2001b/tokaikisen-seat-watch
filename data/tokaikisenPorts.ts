export const TOKAIKISEN_PORTS = [
  "東京",
  "大島",
  "利島",
  "新島",
  "式根島",
  "神津島",
  "三宅島",
  "御蔵島",
  "八丈島",
] as const;

export type TokaikisenPort = (typeof TOKAIKISEN_PORTS)[number];
