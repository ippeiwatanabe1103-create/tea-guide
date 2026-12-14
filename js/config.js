/* =========================================================
   サイト設定
   ========================================================= */
window.SITE_CONFIG = {
  shopName: "",                        // 店名（英語表記）。空なら表示しない
  shopNameJa: "〇〇商店",               // 店名（日本語）
  showSampleBanner: false,              // 「仮データ」表示。本番では false に

  analytics: {
    /* provider:
       "none"        … 計測しない（デバッグ表示のみ）
       "ga4"         … Google Analytics 4（無料・商用OK）← 店頭運用ではこちら推奨
       "goatcounter" … GoatCounter（シンプル。ただし無料枠は非商用向け）
    */
    provider: "none",
    ga4MeasurementId: "G-XXXXXXXXXX",          // GA4 の測定ID
    goatcounterCode: "your-code"              // https://your-code.goatcounter.com の your-code 部分
  },

  /* true にすると、送信されるイベントを画面下に表示（動作確認用）。
     URL に ?debug=1 を付けても一時的にONになります。 */
  debug: false
};
