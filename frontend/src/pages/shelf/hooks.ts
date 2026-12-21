import { State } from "ura";
import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Chat, Course, Deck } from "@/services/types.js";

export function useShelf() {
  const signed = !!currentToken();
  const chats = useQuery<Chat[]>("chats", () =>
    signed ? api.get<Chat[]>("/api/chats") : Promise.resolve([]),
  );
  const courses = useQuery<Course[]>("courses", () => api.get<Course[]>("/api/courses"));
  const decks = useQuery<Deck[]>("decks", () => api.get<Deck[]>("/api/decks"));
  const [flash, setFlash] = State("");

  const closeBook = async (id: number) => {
    setFlash("");
    try {
      await api.del(`/api/chats/${id}`);
      chats.refetch();
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not close the chat");
    }
  };

  return {
    signed,
    loading: chats.loading,
    list: signed ? chats.data || [] : [],
    courses: courses.data || [],
    decks: decks.data || [],
    flash: flash(),
    closeBook,
  };
}
