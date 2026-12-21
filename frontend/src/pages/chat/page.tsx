import ChatRail from "@/_components/organisms/ChatRail.js";
import ChatThread from "@/_components/organisms/ChatThread.js";
import { useChat } from "./hooks.js";

export const title = "Chat · Study";

function ChatPage() {
  const chat = useChat();

  return (
    <main className="chat-shell">
      <exec call={() => chat.settle()} />
      <exec call={() => chat.follow()} />
      <ChatRail list={chat.list} picked={chat.picked} onNew={chat.openNew} onPick={chat.pick} />
      <ChatThread
        heading={chat.heading}
        hint="Saved on this machine"
        rows={chat.rows}
        loading={chat.loading}
        waiting={chat.waiting}
        flash={chat.flash}
        draft={chat.draft}
        emptyTitle="Ask a question."
        emptyText="The reply stays in this chat. Press Enter to send."
        placeholder="Message Study"
        onDraft={chat.onDraft}
        onKey={chat.onKey}
        onSend={chat.onSend}
      />
    </main>
  );
}

export default ChatPage;
