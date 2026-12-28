/* Pickle FX snapshot — read-only, fail-open reference rates (USD base: KRW, JPY, SAR, AED, EUR).
 * Endpoint: AWS Lambda Function URL `pickle-fx-snapshot` (ap-southeast-2, Free Plan, 12 h cache).
 * Reference only — NOT a settlement rate. Shows source + rate date with the numbers.
 * HTML on the page:
 *   <div id="pickle-fx" hidden></div>
 *   <script src="../assets/fx-rates.js" defer></script>
 * If the request fails or exceeds 2.5 s, the box stays hidden (the page works without AWS).
 * Labels follow the page's <html lang> (en / ko / ja / ar, English fallback) so the
 * k-trend-radar language switcher also switches this line; no page script is touched.
 */
(function () {
  try {
    var ENDPOINT = "https://52wotcddeudgq3qpdgjhdxblwu0kcfhv.lambda-url.ap-southeast-2.on.aws/";
    var box = document.getElementById("pickle-fx");
    if (!box || !window.fetch) return;

    var LABELS = {
      en: { ref: "Reference FX rates (USD base)", src: "Source: open.er-api.com", asof: "Rate date", cached: "cached · updates every 12h", live: "fresh", note: "not a settlement rate" },
      ko: { ref: "참고용 기준환율 (USD 기준)", src: "출처: open.er-api.com", asof: "기준시각", cached: "캐시 · 12시간마다 갱신", live: "신규 조회", note: "실제 결제 환율 아님" },
      ja: { ref: "参考為替レート（USD基準）", src: "出典: open.er-api.com", asof: "基準時刻", cached: "キャッシュ・12時間ごとに更新", live: "新規取得", note: "実際の決済レートではありません" },
      ar: { ref: "أسعار صرف مرجعية (بالدولار الأمريكي)", src: "المصدر: open.er-api.com", asof: "وقت التحديث", cached: "نسخة مخزّنة · تُحدَّث كل 12 ساعة", live: "تحديث جديد", note: "ليست سعر تسوية فعليًا" }
    };
    var data = null;

    function labels() {
      var l = String((document.documentElement && document.documentElement.getAttribute("lang")) || "en").toLowerCase();
      if (l.indexOf("ko") === 0) return LABELS.ko;
      if (l.indexOf("ja") === 0) return LABELS.ja;
      if (l.indexOf("ar") === 0) return LABELS.ar;
      return LABELS.en;
    }

    function render() {
      if (!data || !data.rates) return;
      var t = labels();
      var keys = ["KRW", "JPY", "SAR", "AED", "EUR"];
      var html = "";
      keys.forEach(function (k) {
        if (typeof data.rates[k] !== "number") return;
        var v = data.rates[k];
        html += "<span class='fx-pair'>1 USD = " + v.toFixed(k === "JPY" ? 3 : 2) + " " + k + "</span> ";
      });
      var at = data.updated_at ? String(data.updated_at).replace("T", " ").slice(0, 16) + " UTC" : "";
      box.innerHTML =
        html +
        "<small>" + t.ref + " · " + t.src + " · " + t.asof + " " + at +
        " · " + (data.cached ? t.cached : t.live) + " · " + t.note + "</small>";
      box.hidden = false;
    }

    try {
      if (window.MutationObserver) {
        new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
      }
    } catch (e) { /* labels only — never block the rates */ }

    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 2500);
    fetch(ENDPOINT, { mode: "cors", credentials: "omit", cache: "no-store", signal: ctrl.signal })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        clearTimeout(timer);
        if (!d || !d.ok || !d.rates) { box.hidden = true; return; }
        data = d;
        render();
      })
      .catch(function () { clearTimeout(timer); box.hidden = true; });
  } catch (e) { /* fail-open */ }
})();
