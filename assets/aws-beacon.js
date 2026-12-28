/* Pickle click beacon — anonymous, cookie-less, fail-open. No PII, tiny payload.
 * Endpoint: AWS Lambda Function URL `pickle-click-beacon` (ap-southeast-2, Free Plan).
 * If the network fails or times out (2 s), nothing happens: links keep working.
 * Allowed values (server-side whitelist — anything else is rejected with 400):
 *   site:  jp-drop | kr-drop | ktrend | hub | ar      (auto-detected from the URL path)
 *   event: chip_click | drop_click | cta_click | pass_interest | page_ping
 *   item_id: [A-Za-z0-9_-]{1,64}
 *   lang:  [A-Za-z0-9_-]{1,8}
 * Usage: put this file in work/global-book-hub/assets/aws-beacon.js and add
 *   <script src="../assets/aws-beacon.js" defer></script>
 * before </body>, plus data-log-item="..." / data-log-event="..." on clickable elements.
 */
(function () {
  try {
    var ENDPOINT = "https://h522pplsypu36qsuexdykgkuqq0slrcl.lambda-url.ap-southeast-2.on.aws/";
    var MAX_LEN = 1000; // server rejects bodies > 1024 bytes
    var TIMEOUT_MS = 2000;

    function send(payload) {
      try {
        var body = JSON.stringify(payload);
        if (body.length > MAX_LEN) return;
        // 1) sendBeacon: text/plain = CORS-safelisted -> no preflight, never blocks navigation
        if (navigator.sendBeacon) {
          if (navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
        }
        // 2) fetch with a 2 s abort + keepalive, no cookies
        if (window.fetch && window.AbortController) {
          var ctrl = new AbortController();
          var timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS);
          fetch(ENDPOINT, {
            method: "POST",
            body: body,
            keepalive: true,
            mode: "cors",
            credentials: "omit",
            headers: { "content-type": "text/plain" },
            signal: ctrl.signal
          }).catch(function () {}).then(function () { clearTimeout(timer); });
          return;
        }
        // 3) XHR fallback, 2 s timeout
        var x = new XMLHttpRequest();
        x.open("POST", ENDPOINT, true);
        x.timeout = TIMEOUT_MS;
        x.setRequestHeader("Content-Type", "text/plain");
        x.send(body);
      } catch (e) { /* fail-open: never break navigation */ }
    }

    function site() {
      var p = location.pathname;
      if (p.indexOf("/japan-drop-radar") > -1) return "jp-drop";
      if (p.indexOf("/korea-drop-radar") > -1) return "kr-drop";
      if (p.indexOf("/k-trend-radar") > -1) return "ktrend";
      if (/(^|\/)ar(\/|$)/.test(p)) return "ar";
      return "hub";
    }

    function lang() {
      var l = String(document.documentElement.lang || "en").slice(0, 8);
      return /^[A-Za-z0-9_-]{1,8}$/.test(l) ? l : "en";
    }

    function pagePing() { send({ site: site(), event: "page_ping", item_id: "page", lang: lang() }); }
    if (document.readyState === "complete") pagePing();
    else window.addEventListener("load", pagePing, { once: true });

    document.addEventListener("click", function (ev) {
      try {
        var el = ev.target && ev.target.closest ? ev.target.closest("[data-log-item],[data-log-event]") : null;
        if (!el) return;
        var e = el.getAttribute("data-log-event") || "drop_click";
        var i = String(el.getAttribute("data-log-item") || "none").slice(0, 64);
        send({ site: site(), event: e, item_id: i, lang: lang() });
      } catch (err) { /* fail-open */ }
    }, true);
  } catch (e) { /* fail-open */ }
})();
