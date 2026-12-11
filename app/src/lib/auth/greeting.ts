import type { AuthenticatedUser } from "./queries";

/** Keep the welcome out of message history, and never guess a first name. */
export function firstConversationGreeting(
  user: AuthenticatedUser | null | undefined,
  noConversations: boolean,
  locale: "en" | "zh-CN" = "en",
): string {
  const name = user?.name?.trim();
  if (!noConversations || !name || user?.needsName || name === user?.email)
    return locale === "zh-CN" ? "开始会话" : "Start a conversation";
  return locale === "zh-CN"
    ? `你好，${name}！今天想做什么？`
    : `Hi ${name}, what would you like to work on?`;
}
