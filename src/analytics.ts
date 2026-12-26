type GoatCounter = { bind_events?: () => void };

export function countClicks(title: string) {
  return {
    "data-goatcounter-click": title.toLowerCase().replaceAll(" ", "-"),
    "data-goatcounter-title": title,
  };
}

export function countNewLinks() {
  (window as { goatcounter?: GoatCounter }).goatcounter?.bind_events?.();
}
