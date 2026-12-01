(() => {
  "use strict";

  // Run only on Google search-results pages.
  const url = new URL(window.location.href);
  if (!/^\/search\/?$/.test(url.pathname)) return;

  const query = url.searchParams.get("q");
  if (!query || !query.trim()) return;

  // Avoid redirect loops and duplicate exclusions.
  if (/(^|\s)-ai(\s|$)/i.test(query)) return;

  chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
    if (!enabled) return;

    // The setting may have changed while this page was loading.
    const latestUrl = new URL(window.location.href);
    if (!/^\/search\/?$/.test(latestUrl.pathname)) return;
    const latestQuery = latestUrl.searchParams.get("q");
    if (!latestQuery || !latestQuery.trim() || /(^|\s)-ai(\s|$)/i.test(latestQuery)) return;

    latestUrl.searchParams.set("q", `${latestQuery.trim()} -ai`);
    window.location.replace(latestUrl.toString());
  });
})();