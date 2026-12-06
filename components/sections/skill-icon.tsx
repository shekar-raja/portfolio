import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siFastapi,
  siJavascript,
  siNodedotjs,
  siPython,
  siReact,
  siScala,
} from "simple-icons";
import { Database } from "lucide-react";

// Brand marks from Simple Icons (CC0). Keyed by the skill name in skills.json.
const BRAND: Record<string, SimpleIcon> = {
  Python: siPython,
  JavaScript: siJavascript,
  Scala: siScala,
  FastAPI: siFastapi,
  "Node.js": siNodedotjs,
  React: siReact,
  Angular: siAngular,
};

/** Monochrome (currentColor) icon for a skill chip, or null if none is mapped. */
export function SkillIcon({ name }: { name: string }) {
  if (name === "SQL") {
    return <Database aria-hidden className="size-3 shrink-0" strokeWidth={2} />;
  }
  const icon = BRAND[name];
  if (!icon) return null;
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-3 shrink-0"
      fill="currentColor"
    >
      <path d={icon.path} />
    </svg>
  );
}
