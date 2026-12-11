import { useSyncExternalStore } from "react";

const key = "openbot.preview.locale";
type Locale = "en" | "zh-CN";
const listeners = new Set<() => void>();

const zh = {
  chats: "会话",
  conversations: "会话",
  bots: "机器人",
  routines: "例程",
  memory: "记忆",
  skills: "技能",
  artifacts: "产物",
  connections: "应用",
  admin: "管理",
  settings: "设置",
  newConversation: "新建会话",
  searchConversations: "搜索会话",
  search: "搜索…",
  pinned: "已置顶",
  recents: "最近",
  askAnything: "输入你的问题",
  exploreBots: "探索机器人",
  homeHint: "OpenBot 会选择合适的机器人。输入 @ 可手动选择。",
};
type Message = keyof typeof zh;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLocale(): Locale {
  return localStorage.getItem(key) === "zh-CN" ? "zh-CN" : "en";
}

export function usePreviewLocale() {
  const locale = useSyncExternalStore(subscribe, getLocale);
  return {
    locale,
    setLocale(next: Locale) {
      // 语言偏好仅保存在当前浏览器来源，不写入账户或服务端。
      localStorage.setItem(key, next);
      for (const listener of listeners) listener();
    },
    t(id: Message, english: string) {
      return locale === "zh-CN" ? zh[id] : english;
    },
    nav(id: string, english: string) {
      switch (id) {
        case "bots":
        case "routines":
        case "memory":
        case "skills":
        case "artifacts":
        case "connections":
        case "admin":
        case "settings":
          return locale === "zh-CN" ? zh[id] : english;
        default:
          return english;
      }
    },
  };
}
