import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Health, Source, Topic } from "@/services/types.js";

export function useAbout() {
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  const sources = useQuery<Source[]>("sources", () => api.get<Source[]>("/api/sources"));
  const topics = useQuery<Topic[]>("topics", () => api.get<Topic[]>("/api/topics"));
  return {
    signed: !!currentToken(),
    brain: health.data ? health.data.brain : "checking",
    model: health.data ? health.data.model : "model",
    sources: sources.data || [],
    topics: topics.data || [],
  };
}
