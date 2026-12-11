/* =========================================================
   計測モジュール
   送るイベントは4種類だけ（名前に商品キーを含めているので、
   GA4 の「イベント」画面でそのまま商品別の回数が読めます）

     view_A            … 商品Aのページが表示された（QR経由・ボタン経由の合計）
     scan_A            … 商品AのQRコードから来た（URLに src=qr が付いている）
     tap_lighter_A_B   … 商品Aで「Lighter」を押して商品Bへ移動した
     staff_A           … 商品Aで「Show this to staff」を押した（購入意思）
   ========================================================= */
(function () {
  var cfg = (window.SITE_CONFIG && window.SITE_CONFIG.analytics) || { provider: "none" };
  var params = new URLSearchParams(location.search);
  // ?debug=1 で開くと、そのタブを閉じるまでデバッグ表示が続く（?debug=0 で解除）
  try {
    if (params.get("debug") === "1") sessionStorage.setItem("debug", "1");
    if (params.get("debug") === "0") sessionStorage.removeItem("debug");
  } catch (e) {}
  var debug = !!(window.SITE_CONFIG && window.SITE_CONFIG.debug) || params.get("debug") === "1" ||
    (function () { try { return sessionStorage.getItem("debug") === "1"; } catch (e) { return false; } })();

  // 同じ人が同じタブで何度もリロードしても重複カウントしないための簡易ガード
  function once(key) {
    try {
      var k = "sent:" + key;
      if (sessionStorage.getItem(k)) return false;
      sessionStorage.setItem(k, "1");
    } catch (e) { /* プライベートモード等では常に送信 */ }
    return true;
  }

  /* ---------- プロバイダ別の初期化 ---------- */
  var gcQueue = [];
  var gcReady = false;

  if (cfg.provider === "ga4" && cfg.ga4MeasurementId && cfg.ga4MeasurementId.indexOf("XXXX") === -1) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    // ページビューは自前で送る（商品キーをタイトルに入れるため）
    window.gtag("config", cfg.ga4MeasurementId, { send_page_view: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4MeasurementId);
    document.head.appendChild(s);
  }

  if (cfg.provider === "goatcounter" && cfg.goatcounterCode && cfg.goatcounterCode !== "your-code") {
    window.goatcounter = { no_onload: true };
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://gc.zgo.at/count.js";
    g.setAttribute("data-goatcounter", "https://" + cfg.goatcounterCode + ".goatcounter.com/count");
    g.onload = function () {
      gcReady = true;
      gcQueue.forEach(function (f) { f(); });
      gcQueue = [];
    };
    document.head.appendChild(g);
  }

  /* ---------- 送信 ---------- */
  function send(name, extra, title) {
    var data = extra || {};
    if (cfg.provider === "ga4" && window.gtag) {
      window.gtag("event", name, data);
    }
    if (cfg.provider === "goatcounter") {
      var fire = function () {
        if (window.goatcounter && window.goatcounter.count) {
          window.goatcounter.count({ path: name, title: title || name, event: true });
        }
      };
      gcReady ? fire() : gcQueue.push(fire);
    }
    log(name, data);
  }

  function pageview(title, path) {
    if (cfg.provider === "ga4" && window.gtag) {
      window.gtag("event", "page_view", {
        page_title: title,
        page_location: location.origin + location.pathname + path
      });
    }
    if (cfg.provider === "goatcounter") {
      var fire = function () {
        window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: path, title: title });
      };
      gcReady ? fire() : gcQueue.push(fire);
    }
    log("page_view", { title: title, path: path });
  }

  /* ---------- デバッグ表示 ---------- */
  var panel = null;
  function log(name, data) {
    if (!debug) return;
    console.log("[analytics]", name, data);
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "debug-panel";
      panel.innerHTML = "<strong>debug: sent events (" + (cfg.provider || "none") + ")</strong>";
      document.body.appendChild(panel);
    }
    var row = document.createElement("div");
    row.textContent = new Date().toLocaleTimeString() + "  " + name;
    panel.appendChild(row);
  }

  window.Analytics = { send: send, pageview: pageview, once: once, debug: debug };
})();
