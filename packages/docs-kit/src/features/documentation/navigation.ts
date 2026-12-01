import { site } from "../../site.js";
import type { Group } from "../../config.js";
export type { Group, Item } from "../../config.js";
export const sections: Group[] = site.navigation;
export const apiSections: Group[] = site.apiNavigation;
