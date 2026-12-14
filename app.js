/* =========================================================
   画面の組み立て（通常は編集不要）
   URL の ?p=A で商品ページ、?p が無ければ一覧ページを表示
   ========================================================= */
(function () {
  var P = window.PRODUCTS || {};
  var ORDER = window.PRODUCT_ORDER || Object.keys(P);
  var CFG = window.SITE_CONFIG || {};
  var A = window.Analytics;
  var app = document.getElementById("app");

  var params = new URLSearchParams(location.search);
  var key = (params.get("p") || "").toUpperCase();
  var src = params.get("src");     // "qr" ならQRコード経由
  var from = (params.get("from") || "").toUpperCase();
  var via = params.get("via");     // 押されたボタンの kind

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safe(s) { return String(s || "").replace(/[^a-zA-Z0-9]/g, "").toLowerCase(); }
  function toF(c) { return Math.round(c * 9 / 5 + 32); }

  function tasteRow(t) {
    var dots = "";
    for (var i = 1; i <= 5; i++) dots += '<span class="dot' + (i <= t.value ? " on" : "") + '"></span>';
    var none = t.value === 0 ? '<span class="zero">None</span>' : "";
    return '<div class="taste-row"><span class="taste-label">' + esc(t.label) + "</span>" +
      '<span class="dots" aria-label="' + t.value + ' of 5">' + dots + "</span>" + none + "</div>";
  }

  function banner() {
    return CFG.showSampleBanner ? '<div class="sample-banner">Prototype — sample data</div>' : "";
  }

  function footer() {
    var on = CFG.analytics && CFG.analytics.provider && CFG.analytics.provider !== "none";
    return '<footer class="foot">' +
      (on ? "<p>This page uses " + (CFG.analytics.provider === "ga4" ? "Google Analytics" : "GoatCounter") +
        " to count page views and button taps" + (CFG.analytics.provider === "ga4" ? " (cookies are used)" : "") +
        ". We do not collect your name or contact details." +
        (CFG.analytics.provider === "ga4" ? ' <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a>' : "") +
        "</p>" : "") +
      (CFG.shopName ? "<p>" + esc(CFG.shopName) + "</p>" : "") + "</footer>";
  }

  function header(back) {
    return '<header class="top">' +
      (back ? '<a class="back" href="./">‹ All products</a>' : "<span></span>") +
      '<span class="shop">' + esc(CFG.shopName) + "</span></header>";
  }

  // 「理由」ボタンから来たとき、ページ上部に理由とおすすめポイントを出す
  function reasonBanner(k) {
    if (!from || !P[from] || !via) return "";
    var btn = (P[from].next || []).filter(function (n) { return n.to === k && safe(n.kind) === safe(via); })[0];
    if (!btn) return "";
    return '<div class="reason">' +
      '<p class="reason-q">“' + esc(btn.label) + '” → try this instead</p>' +
      (btn.why ? '<p class="reason-a">' + esc(btn.why) + "</p>" : "") +
      '<a class="reason-back" href="?p=' + from + '">‹ Back to ' + esc(P[from].name) + "</a></div>";
  }

  // 試飲できる商品だけ、ページ上部に試飲の案内を出す（products.js の tasting: true）
  function tastingBox(k) {
    if (!P[k].tasting) return "";
    return '<div class="tasting">' +
      '<p class="tasting-title">Free tasting available</p>' +
      '<p class="tasting-text">Not sure about the taste? Try it before you buy — just show this to our staff.</p>' +
      '<button type="button" class="tasting-btn" id="tastingBtn">Ask for a taste</button></div>';
  }

  /* ---------------- 商品ページ ---------------- */
  function renderProduct(k) {
    var p = P[k];
    var qb = p.quickBrew;
    var tempText = !qb.tempC ? "Cold or hot" : qb.tempC >= 100 ? "Boiling" : qb.tempC + "°C / " + toF(qb.tempC) + "°F";

    var nextHtml = (p.next || []).map(function (n) {
      var t = P[n.to];
      if (!t) return "";
      var href = "?p=" + encodeURIComponent(n.to) + "&from=" + encodeURIComponent(k) + "&via=" + encodeURIComponent(safe(n.kind));
      return '<a class="next-btn" href="' + href + '">' +
        '<span class="next-main">' + esc(n.label) + ' <span class="arrow">→</span></span>' +
        '<span class="next-sub">Try: ' + esc(n.sub || t.name) + "</span></a>";
    }).join("");

    app.innerHTML = banner() + header(true) +
      '<main class="product">' + reasonBanner(k) + tastingBox(k) +
        (p.image ? '<div class="hero"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '"></div>' : '<div class="no-hero"></div>') +
        '<p class="category">' + esc(p.category) + "</p>" +
        "<h1>" + esc(p.name) + "</h1>" +
        '<p class="name-ja" translate="no">' + esc(p.nameJa) + "</p>" +
        (p.price ? '<p class="price">' + esc(p.price) + "</p>" : "") +
        '<p class="catch">' + esc(p.catchcopy) + "</p>" +

        '<section class="card"><h2>Taste</h2>' + p.taste.map(tasteRow).join("") + "</section>" +

        '<section class="card servings"><h2>How much is in it?</h2>' +
          '<p class="big">' + esc(p.servings.headline) + "</p>" +
          "<p>" + esc(p.servings.detail) + "</p></section>" +

        '<section class="card"><h2>How to make it</h2>' +
          '<div class="quick">' +
            '<div><span class="q-num">' + esc(qb.leaves) + '</span><span class="q-lbl">Amount</span></div>' +
            '<div><span class="q-num">' + esc(qb.water) + '</span><span class="q-lbl">Water</span></div>' +
            '<div><span class="q-num">' + esc(tempText) + '</span><span class="q-lbl">Temp</span></div>' +
            '<div><span class="q-num">' + esc(qb.time) + '</span><span class="q-lbl">Time</span></div>' +
          "</div>" +
          '<ol class="steps">' + p.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>" +
          (p.noTeapot ? '<p class="note">' + esc(p.noTeapot) + "</p>" : "") +
        "</section>" +

        '<section class="card"><h2>Good for</h2><ul class="tags">' +
          p.goodFor.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul>" +
          '<p class="note">' + esc(p.storage) + "</p></section>" +

        '<section class="next"><h2>Not for you? Tell us why</h2>' +
          '<p class="next-lead">Tap the reason — we\'ll show you a better match.</p>' + nextHtml + "</section>" +

        '<button class="staff-btn" id="staffBtn" type="button">Show this to staff<span>I\'d like to buy this</span></button>' +
      "</main>" +

      '<div class="modal" id="staffModal" hidden>' +
        '<div class="modal-inner" role="dialog" aria-modal="true">' +
          '<p class="modal-hint">Please show this screen to the staff</p>' +
          '<p class="modal-ja" id="modalJa" translate="no"></p>' +
          '<button type="button" class="close" id="closeModal">Close</button>' +
        "</div></div>" + footer();

    document.title = p.name + (CFG.shopName ? " | " + CFG.shopName : "");

    // ---- 計測 ----
    A.pageview(k + " | " + p.name, "?p=" + k);
    A.send("view_" + k, { product: k });
    if (src === "qr") A.send("scan_" + k, { product: k });
    if (from && P[from] && via) A.send("tap_" + safe(via) + "_" + from + "_" + k, { from: from, to: k, kind: safe(via) });

    var modal = document.getElementById("staffModal");
    var modalJa = document.getElementById("modalJa");
    document.getElementById("staffBtn").onclick = function () {
      modalJa.innerHTML = esc(p.staffPhrase).replace("：", "<br>");
      modal.hidden = false;
      if (A.once("staff_" + k)) A.send("staff_" + k, { product: k });
    };
    var tBtn = document.getElementById("tastingBtn");
    if (tBtn) tBtn.onclick = function () {
      modalJa.innerHTML = "試飲をお願いします<br>" + esc(p.nameJa);
      modal.hidden = false;
      if (A.once("taste_" + k)) A.send("taste_" + k, { product: k });
    };
    document.getElementById("closeModal").onclick = function () { modal.hidden = true; };
    modal.onclick = function (e) { if (e.target === modal) modal.hidden = true; };
  }

  /* ---------------- 一覧ページ ---------------- */
  function renderList() {
    var cards = ORDER.filter(function (k) { return P[k]; }).map(function (k) {
      var p = P[k];
      return '<a class="list-card" href="?p=' + k + '">' +
        (p.image ? '<img src="' + esc(p.image) + '" alt="">' : '<span class="list-key">' + esc(p.category.split(" (")[0]) + "</span>") +
        '<div><p class="category">' + esc(p.category) + "</p>" +
        '<p class="list-name">' + esc(p.name) + "</p>" +
        '<p class="list-sub">' + esc(p.servings.headline) + (p.price ? " · " + esc(p.price) : "") + "</p></div></a>";
    }).join("");

    app.innerHTML = banner() + header(false) +
      '<main class="list">' +
        "<h1>Japanese Tea Guide</h1>" +
        '<p class="catch">Not sure which one to choose? Tap a product to see the taste, how to make it, and how many cups you get.</p>' +
        cards +
      "</main>" + footer();

    document.title = "Japanese Tea Guide" + (CFG.shopName ? " | " + CFG.shopName : "");
    A.pageview("List", "?p=list");
    A.send("view_list", {});
    if (src === "qr") A.send("scan_list", {});
  }

  /* ---------------- ルーティング ---------------- */
  if (key && P[key]) renderProduct(key); else renderList();

  // 計測用パラメータをURLから消す（リロード・共有で二重カウントしないため）
  if (src || from || via) {
    history.replaceState(null, "", location.pathname + (key && P[key] ? "?p=" + key : ""));
  }
  window.scrollTo(0, 0);
})();
