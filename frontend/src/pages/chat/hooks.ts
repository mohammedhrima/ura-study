import { State, getParams, navigate, setQuery } from "ura";
import { useMutation, useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Chat, ChatReply, History } from "@/services/types.js";

function stickBottom(stamp: string) {
  const box = document.querySelector(".bubbles") as HTMLElement | null;
  if (!box || box.dataset.stamp === stamp) return;
  box.dataset.stamp = stamp;
  box.scrollTop = box.scrollHeight;
}

export function useChat() {
  const signed = !!currentToken();
  if (!signed) navigate("/login");
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const asked = Number(getParams().thread || "0");
  const [picked, setPicked] = State(asked > 0 ? asked : 0);
  const history = useQuery<History>(["history", picked()], () =>
    signed && picked() ? api.get<History>(`/api/chats/${picked()}`) : Promise.resolve({ messages: [] }),
  );
  const send = useMutation<ChatReply, { query: string; chatId: number }>((vars) =>
    api.post("/api/chat", vars),
  );
  const [draft, setDraft] = State("");
  const [flash, setFlash] = State("");
  const [waiting, setWaiting] = State(false);
  const rows = history.data?.messages || [];
  const list = chats.data || [];
  const current = list.find((chat) => chat.id === picked());

  const pick = (id: number) => {
    setPicked(id);
    setQuery("thread", id ? String(id) : null);
  };

  const settle = () => {
    if (picked() || !list.length) return;
    pick(list[list.length - 1].id);
  };

  const follow = () => {
    stickBottom(`${rows.length}:${waiting()}:${rows[rows.length - 1]?.content || ""}`);
  };

  const openNew = async () => {
    setFlash("");
    try {
      const chat = await api.post<Chat>("/api/chats", { title: "New chat" });
      pick(chat.id);
      chats.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not start a chat");
    }
  };

  const speak = async () => {
    const query = draft().trim();
    if (!query || waiting()) return;
    setFlash("");
    setWaiting(true);
    try {
      const got = await send.mutate({ query, chatId: picked() });
      setDraft("");
      pick(got.chatId);
      chats.refetch();
      history.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not send");
    } finally {
      setWaiting(false);
    }
  };

  const onKey = (event: KeyboardEvent) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      speak();
    }
  };

  return {
    list,
    picked: picked(),
    heading: current?.title || "New chat",
    rows,
    loading: signed && !!picked() && history.loading && rows.length === 0,
    waiting: waiting(),
    flash: flash(),
    draft: draft(),
    settle,
    follow,
    openNew,
    pick,
    onDraft: (event: any) => setDraft(event.target.value),
    onKey,
    onSend: (event: Event) => {
      event.preventDefault();
      speak();
    },
  };
}
