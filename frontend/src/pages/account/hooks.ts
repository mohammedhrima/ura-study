import { navigate } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { clearToken, currentToken } from "@/services/session.js";
import type { Chat, Me, Stats } from "@/services/types.js";

export function useAccount() {
  const signed = !!currentToken();
  const me = useQuery<Me>("me", () =>
    signed ? api.get<Me>("/api/auth/me") : Promise.resolve(undefined as unknown as Me),
  );
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const stats = useQuery<Stats>("stats", () => api.get<Stats>("/api/stats"));

  const leave = () => {
    clearToken();
    navigate("/");
  };

  const count = (chats.data || []).length;
  const shelfLine = count === 1 ? "1 chat kept" : `${count} chats kept`;
  const houseLine = stats.data
    ? `${stats.data.courses} courses · ${stats.data.decks} decks · ${stats.data.cards} cards · ${stats.data.sources} sources`
    : "desk counts loading";

  return {
    signed,
    email: me.data?.email || "",
    name: me.data?.displayName || "",
    shelfLine,
    houseLine,
    leave,
  };
}
