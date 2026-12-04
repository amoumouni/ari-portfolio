(() => {
  for (const link of document.querySelectorAll("a[data-portfolio-back]")) {
    const from = document.referrer ? new URL(document.referrer) : null;
    const fallback = new URL(link.href);
    const canGoBack = window.navigation?.canGoBack ??
      (history.length > 1 && Boolean(from));
    const isFromCoding = from?.origin === fallback.origin &&
      from.pathname === fallback.pathname;
    const useHistory = canGoBack &&
      (link.dataset.portfolioBack !== "coding" || isFromCoding);

    if (!useHistory) continue;
    if (link.dataset.backLabel) link.textContent = link.dataset.backLabel;

    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey ||
          event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      history.back();
    });
  }
})();
