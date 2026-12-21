import { useQuery } from "@/services/query.js";
import api from "@/services/api.js";
import { currentToken } from "@/services/session.js";
import type { Health } from "@/services/types.js";

export function useHome() {
  const health = useQuery<Health>("health", () => api.get<Health>("/api/health"));
  return {
    signed: !!currentToken(),
    brain: health.data ? health.data.brain : "checking",
    model: health.data ? health.data.model : "model",
  };
}
