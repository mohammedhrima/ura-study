import Button from "@/_components/atoms/Button.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";
import type { Chat } from "@/services/types.js";

type ChatRailProps = {
  list: Chat[];
  picked: number;
  onNew: () => void;
  onPick: (id: number) => void;
};

function ChatRail(props: ChatRailProps) {
  return (
    <aside className="rail">
      <Button onclick={props.onNew}>New chat</Button>
      <ButtonLink href="/shelf" variant="ghost">The shelf</ButtonLink>
      <ura-loop on={props.list} by="id">
        {(chat: Chat) => (
          <button
            type="button"
            className={props.picked === chat.id ? "rail-item on" : "rail-item"}
            onclick={() => props.onPick(chat.id)}
          >
            {chat.title}
          </button>
        )}
      </ura-loop>
    </aside>
  );
}

export default ChatRail;
