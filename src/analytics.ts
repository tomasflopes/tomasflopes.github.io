type GoatCounter = { bind_events?: () => void };

/** GoatCounter counts clicks on elements with these attributes: "CV download" shows up as cv-download. */
export function countClicks(title: string) {
  return {
    "data-goatcounter-click": title.toLowerCase().replaceAll(" ", "-"),
    "data-goatcounter-title": title,
  };
}

/** GoatCounter looks for links once, when the page loads. Call this after adding more. */
export function countNewLinks() {
  (window as { goatcounter?: GoatCounter }).goatcounter?.bind_events?.();
}
