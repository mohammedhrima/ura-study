import Button from "@/_components/atoms/Button.js";
import ButtonLink from "@/_components/atoms/ButtonLink.js";
import EmptyState from "@/_components/molecules/EmptyState.js";
import type { Chat } from "@/services/types.js";

type ThreadShelfProps = {
  signed: boolean;
  loading: boolean;
  list: Chat[];
  flash: string;
  onClose: (id: number) => void;
};

function ThreadShelf(props: ThreadShelfProps) {
  return (
    <div>
      <ura-if cond={!props.signed}>
        <div className="shelf-empty">
          <EmptyState
            kicker="Account"
            title="The shelf opens after you sign in."
            text="Study keeps every chat with the account. Sign in to see the threads already written down."
          />
          <div className="hero-actions">
            <ButtonLink href="/login">Sign in</ButtonLink>
            <ButtonLink href="/signup" variant="outline">Create account</ButtonLink>
          </div>
        </div>
      </ura-if>
      <ura-if cond={props.signed && props.loading && props.list.length === 0}>
        <p className="lead">Opening the shelf…</p>
      </ura-if>
      <ura-if cond={props.signed && !props.loading && props.list.length === 0}>
        <div className="shelf-empty">
          <EmptyState
            kicker="Empty shelf"
            title="No chats kept yet."
            text="Start a chat and it will appear here as a saved thread."
          />
          <ButtonLink href="/chat">Start a chat</ButtonLink>
        </div>
      </ura-if>
      <ura-if cond={!!props.flash}>
        <p className="lead">{props.flash}</p>
      </ura-if>
      <div className="shelf-grid">
        <ura-loop on={props.list} by="id">
          {(chat: Chat, index: number) => (
            <article className="shelf-book" data-reveal>
              <span className="shelf-spine"></span>
              <p className="kicker">Chat {index + 1}</p>
              <h2>{chat.title}</h2>
              <p className="lead">Kept on this machine. Open it to continue.</p>
              <div className="shelf-actions">
                <ButtonLink href={`/chat?thread=${chat.id}`}>Open chat</ButtonLink>
                <Button variant="ghost" onclick={() => props.onClose(chat.id)}>Close</Button>
              </div>
            </article>
          )}
        </ura-loop>
      </div>
    </div>
  );
}

export default ThreadShelf;
