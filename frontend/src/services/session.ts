import { getCookie, setCookie, rmCookie, getCurrentRoute } from "ura";

const KEY = "studyToken";

export function currentToken(): string {
  if (typeof document === "undefined" || typeof document.cookie !== "string") return "";
  return getCookie(KEY) || "";
}

export function setToken(token: string) {
  if (typeof document === "undefined" || typeof document.cookie !== "string") return;
  setCookie(KEY, token);
}

export function clearToken() {
  if (typeof document === "undefined" || typeof document.cookie !== "string") return;
  rmCookie(KEY);
}

export function active(path: string) {
  const here = getCurrentRoute();
  if (path === "/") return here === "/";
  return here === path || here.startsWith(path + "/");
}
