import Callout from "@/_components/molecules/Callout.js";
import Composer from "@/_components/molecules/Composer.js";
import EmptyState from "@/_components/molecules/EmptyState.js";
import MessageNote from "@/_components/molecules/MessageNote.js";
import type { Message } from "@/services/types.js";

type ChatThreadProps = {
  heading: string;
  hint: string;
  rows: Message[];
  pending?: string;
  loading?: boolean;
  waiting: boolean;
  flash: string;
  draft: string;
  emptyTitle: string;
  emptyText: string;
  placeholder: string;
  onDraft: (event: any) => void;
  onKey?: (event: KeyboardEvent) => void;
  onSend: (event: Event) => void;
};

function ChatThread(props: ChatThreadProps) {
  return (
    <section className="thread">
      <div className="thread-head">
        <h1>{props.heading}</h1>
        <p>{props.hint}</p>
      </div>
      <div className="bubbles">
        <ura-if cond={!!props.loading && props.rows.length === 0}>
          <EmptyState kicker="Study" title="Opening the chat…" text="The last lines are coming back." />
        </ura-if>
        <ura-if cond={!props.loading && props.rows.length === 0 && !props.waiting && !props.pending}>
          <EmptyState kicker="Study" title={props.emptyTitle} text={props.emptyText} />
        </ura-if>
        <ura-loop on={props.rows} by="id">
          {(row: Message) => (
            <MessageNote
              who={row.role === "user" ? "You" : "Study"}
              text={row.content}
              mine={row.role === "user"}
            />
          )}
        </ura-loop>
        <ura-if cond={!!props.pending}>
          <MessageNote who="You" text={props.pending || ""} mine={true} />
        </ura-if>
        <ura-if cond={props.waiting}>
          <MessageNote who="Study" text="Thinking…" wait={true} />
        </ura-if>
      </div>
      <ura-if cond={!!props.flash}>
        <Callout>{props.flash}</Callout>
      </ura-if>
      <Composer
        value={props.draft}
        placeholder={props.placeholder}
        waiting={props.waiting}
        oninput={props.onDraft}
        onkeydown={props.onKey}
        onsubmit={props.onSend}
      />
    </section>
  );
}

export default ChatThread;
