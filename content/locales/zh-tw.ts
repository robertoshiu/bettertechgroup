import { aiBenchmarks } from "../ai-benchmarks";
import { equipmentSegments } from "../equipment";
import { nav, services, site, stats } from "../site";
import type { Content } from "../types";
import { ui } from "../ui";

/** 繁體中文（預設語系）— 全站文案的源頭 */
const content: Content = {
  site,
  nav,
  stats,
  services,
  equipmentSegments,
  aiBenchmarks,
  ui,
};

export default content;
