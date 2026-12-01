import type { NewPageConfig } from "./types";

/**
 * Pages that use the shared English treatment template. A page appears here once its config exists.
 * On the live site (production) only pages whose status is "live" use the new design; every other
 * page keeps its current design until Sofia has approved the new one. Previews show all of them.
 */
const configs: Record<string, NewPageConfig> = {};

export function registerNewPage(slug: string, cfg: NewPageConfig) {
  configs[slug] = cfg;
}

export function getNewPageConfig(slug: string): NewPageConfig | null {
  const cfg = configs[slug];
  if (!cfg) return null;
  if (process.env.VERCEL_ENV === "production" && cfg.status !== "live") return null;
  return cfg;
}
