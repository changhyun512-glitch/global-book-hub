/* Pickle FX snapshot — read-only, fail-open reference rates (USD base: KRW, JPY, SAR, AED, EUR).
 * Endpoint: AWS Lambda Function URL `pickle-fx-snapshot` (ap-southeast-2, Free Plan, 12 h cache).
 * Reference only — NOT a settlement rate. Shows official source + timestamp with the numbers.
 * HTML on the page:
 *   <div id="pickle-fx" hidden></div>
 *   <script src="../assets/fx-rates.js" defer></script>
 * If the request fails or exceeds 2.5 s, the box stays hidden (the page works without AWS).
 */
(function () {
  try {
    var ENDPOINT = "https://52wotcddeudgq3qpdgjhdxblwu0kcfhv.lambda-url.ap-southeast-2.on.aws/";
    var box = document.getElementById("pickle-fx");
    if (!box || !window.fetch) return;
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 2500);
    fetch(ENDPOINT, { mode: "cors", credentials: "omit", cache: "no-store", signal: ctrl.signal })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        clearTimeout(timer);
        if (!d || !d.ok || !d.rates) { box.hidden = true; return; }
        var keys = ["KRW", "JPY", "SAR", "AED", "EUR"];
        var html = "";
        keys.forEach(function (k) {
          if (typeof d.rates[k] !== "number") return;
          var v = d.rates[k];
          html += "<span class='fx-pair'>1 USD = " + v.toFixed(k === "JPY" ? 3 : 2) + " " + k + "</span> ";
        });
        var at = d.updated_at ? String(d.updated_at).replace("T", " ").slice(0, 16) + " UTC" : "";
        box.innerHTML =
          html +
          "<small>참고용 기준환율(USD) · 출처: open.er-api.com · 기준시각 " + at +
          (d.cached ? " · 캐시" : "") + " · 실제 결제 환율 아님</small>";
        box.hidden = false;
      })
      .catch(function () { clearTimeout(timer); box.hidden = true; });
  } catch (e) { /* fail-open */ }
})();
