/** Scroll smoothly to a section, focusing it for keyboard and screen-reader users. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, "", id === "top" ? "/" : `/#${id}`);
  return true;
}
