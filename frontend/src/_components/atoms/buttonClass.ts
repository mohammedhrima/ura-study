import { cx } from "./cx.js";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonSize = "md" | "lg";

export function buttonClass(
  variant: ButtonVariant = "solid",
  size: ButtonSize = "md",
  className = "",
) {
  return cx("btn", `btn-${variant}`, size === "lg" ? "btn-lg" : "", className);
}
