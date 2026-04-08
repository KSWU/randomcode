import { withBase } from "./withBase";

export const mainNavItems = [
  { id: "home", label: "首頁", href: withBase("/") },
  { id: "projects", label: "作品集", href: withBase("/projects") },
];

export const contactLink = {
  label: "馬上諮詢",
  href: withBase("/contact"),
};
