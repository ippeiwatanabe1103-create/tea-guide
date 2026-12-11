/* =========================================================
   商品データ（ここを書き換えれば内容が変わります）
   ---------------------------------------------------------
   ・キー（"A" など）が URL の ?p=A に対応します。
     QRコードを印刷した後はキーを変えないでください。
   ・"next" は「合わなかった理由」ボタン。label=理由、to=おすすめ先、why=移動先ページの上に出る一言。
     kind は計測イベント名になります（英小文字のみ。tap_bitter_D_E のように記録）。
   ・taste の value は 0〜5 の整数。
   ・price は「店頭の税込価格」を入れる（空 "" なら表示されません）。
   ・【要確認】と書いた所は、パッケージ裏の表示を見て正しい値に直してください。
   ・説明文はメーカーサイトの文章をコピーせず、自分の言葉で書いています。
   ========================================================= */

window.PRODUCTS = {
  /* ---------- A：宇治抹茶 100g（Towa Kanbutu） ---------- */
  A: {
    name: "Uji Matcha 100g",
    nameJa: "宇治抹茶 100g",
    category: "Matcha (ceremonial grade)",
    image: "images/A.svg",            // 店で撮った写真に差し替え → "images/A.jpg"
    price: "",                        // 【要確認】店頭の税込価格 例: "¥3,000 (tax incl.)"
    catchcopy:
      "Matcha from Uji, Kyoto — Japan's most famous matcha region. Smooth, bright green and well balanced. A big 100 g pack for people who drink matcha every day.",
    taste: [
      { label: "Richness", value: 4 },
      { label: "Bitterness", value: 2 },
      { label: "Caffeine", value: 4 }
    ],
    quickBrew: { leaves: "2 g (1 tsp)", water: "70 ml", tempC: 80, time: "Whisk 15 sec" },
    servings: {
      headline: "About 50 cups",
      detail: "One 100 g pack makes about 50 cups of matcha (2 g per cup). As a latte, about 30–50 glasses."
    },
    steps: [
      "Sift 1 teaspoon (2 g) of matcha into a bowl so there are no lumps.",
      "Add 70 ml of hot water (about 80°C / 176°F — not boiling).",
      "Whisk quickly in a \"W\" or \"M\" shape for about 15 seconds until it gets foamy.",
      "For a latte: make the matcha the same way, then add 150 ml of warm or cold milk."
    ],
    noTeapot: "No bamboo whisk? A small milk frother or shaking in a sealed bottle also works. If you want no tools at all, try the easy-mix matcha below.",
    goodFor: ["Matcha every day", "Matcha latte", "Baking"],
    storage: "After opening, keep sealed in the fridge and use within 1 month. Matcha loses its color and aroma quickly.",
    staffPhrase: "この商品をください：宇治抹茶 100g",
    next: [
      { kind: "bitter", label: "Too bitter", sub: "Hojicha", to: "E", why: "Roasted tea — smooth, with almost no bitterness." },
      { kind: "effort", label: "Too much work (need a whisk)", sub: "Easy-mix matcha", to: "C", why: "No whisk needed — just stir into water or milk." },
      { kind: "size", label: "Too big / too much", sub: "Organic matcha 20 g", to: "B", why: "A small 20 g tin — about 10 cups. Easy to try." },
      { kind: "simple", label: "I just want normal green tea", sub: "Green tea bags", to: "D", why: "Just put a bag in your cup. No powder, no tools." }
    ]
  },

  /* ---------- B：有機抹茶 駿河の昔 20g（葉桐） ---------- */
  B: {
    name: "Organic Matcha \"Suruga no Mukashi\" 20g",
    nameJa: "有機抹茶 駿河の昔 20g",
    category: "Organic matcha",
    image: "images/B.svg",
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Organic matcha from Fujieda, Shizuoka (JAS organic certified). Grown without chemical pesticides or fertilizers. Mild and sweet with a lovely aroma. Comes in a small tin — perfect as a gift.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 2 },
      { label: "Caffeine", value: 4 }
    ],
    quickBrew: { leaves: "2 g (1 tsp)", water: "70 ml", tempC: 80, time: "Whisk 15 sec" },
    servings: {
      headline: "About 10 cups",
      detail: "One 20 g tin makes about 10 cups of matcha (2 g per cup). A good size to try matcha or to give as a souvenir."
    },
    steps: [
      "Sift 1 teaspoon (2 g) of matcha into a bowl.",
      "Add 70 ml of hot water (about 80°C / 176°F).",
      "Whisk quickly in a \"W\" shape for about 15 seconds until foamy.",
      "Enjoy it as it is, or add milk for a latte."
    ],
    noTeapot: "No bamboo whisk? A small milk frother works too.",
    goodFor: ["Gift / souvenir", "Organic lovers", "First time trying matcha"],
    storage: "Best before: 12 months from production. After opening, keep sealed in the fridge and use soon.",
    staffPhrase: "この商品をください：有機抹茶 駿河の昔 20g",
    next: [
      { kind: "bitter", label: "Too bitter", sub: "Hojicha", to: "E", why: "Roasted tea — smooth, with almost no bitterness." },
      { kind: "effort", label: "Too much work (need a whisk)", sub: "Easy-mix matcha", to: "C", why: "No whisk needed — just stir into water or milk." },
      { kind: "small", label: "Too small", sub: "Uji matcha 100 g", to: "A", why: "5 times bigger — about 50 cups. Better value." }
    ]
  },

  /* ---------- C：辻利 さらっととける抹茶 30g（片岡物産） ---------- */
  C: {
    name: "Tsujiri Easy-Mix Matcha 30g",
    nameJa: "辻利 さらっととける抹茶（袋）30g",
    category: "Instant matcha (unsweetened)",
    image: "images/C.svg",
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Granulated matcha that mixes right into cold water or milk — no lumps, no whisk. No sugar added, so you can use it for drinks, baking or cooking.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 2 },
      { label: "Sweetness", value: 0 }
    ],
    quickBrew: { leaves: "1–2 tsp", water: "150 ml", tempC: 0, time: "Stir 10 sec" },  // 【要確認】袋の表示に合わせる
    servings: {
      headline: "About 15 cups",                                                     // 【要確認】
      detail: "One 30 g bag makes about 15 drinks (about 2 g each). Use more for a stronger taste."
    },
    steps: [
      "Put 1–2 teaspoons into a glass or a bottle.",
      "Add 150 ml of water or milk — cold or hot are both OK.",
      "Stir or shake for a few seconds. Done!",
      "Add sugar or honey if you like it sweet. Also great in pancakes, cookies or ice cream."
    ],
    noTeapot: "No tools needed. Works even in a water bottle.",
    goodFor: ["Iced matcha latte", "Baking & cooking", "Travelers (no tools)"],
    storage: "Close the zipper tightly after opening and keep away from heat and moisture.",
    staffPhrase: "この商品をください：辻利 さらっととける抹茶",
    next: [
      { kind: "bitter", label: "Too bitter", sub: "Hojicha", to: "E", why: "Roasted tea — smooth, with almost no bitterness." },
      { kind: "powder", label: "I prefer tea, not powder", sub: "Green tea bags", to: "D", why: "Classic green tea in easy tea bags." },
      { kind: "authentic", label: "I want the real tea-ceremony style", sub: "Uji matcha 100 g", to: "A", why: "Matcha for whisking the traditional way." },
      { kind: "gift", label: "Not nice enough for a gift", sub: "Organic matcha tin", to: "B", why: "Organic matcha in a small tin — looks great as a gift." }
    ]
  },

  /* ---------- D：JAS有機栽培一番茶 緑茶ティーバッグ 3g×15（葉桐） ---------- */
  D: {
    name: "Organic Green Tea Bags (15 bags)",
    nameJa: "JAS有機栽培一番茶 緑茶ティーバッグ 3g×15",
    category: "Green tea (tea bags)",
    image: "images/D.svg",
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "JAS organic green tea from the first harvest of the year, grown in the hills of Shizuoka. Just put a bag in your cup — the easiest way to enjoy Japanese tea.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 3 },
      { label: "Caffeine", value: 3 }
    ],
    quickBrew: { leaves: "1 bag (3 g)", water: "150–200 ml", tempC: 90, time: "1–2 min" },  // 【要確認】袋裏の淹れ方
    servings: {
      headline: "15 bags = 15+ cups",
      detail: "Each bag makes 1 cup. You can use the same bag a second time for a lighter cup."
    },
    steps: [
      "Put 1 tea bag in a cup.",
      "Pour 150–200 ml of hot water (about 90°C / 194°F).",
      "Wait 1–2 minutes, moving the bag gently.",
      "Take the bag out and enjoy. Also good as cold-brew: 1 bag in 500 ml cold water, 1–2 hours in the fridge."
    ],
    noTeapot: "No teapot needed — a mug is enough. Easy in a hotel room, too.",
    goodFor: ["Hotel room / office", "Everyday tea", "Organic lovers"],
    storage: "Best before: 12 months from production. Keep sealed, away from light and heat.",
    staffPhrase: "この商品をください：有機緑茶ティーバッグ",
    next: [
      { kind: "bitter", label: "Too bitter", sub: "Hojicha", to: "E", why: "Roasted tea — smooth, with almost no bitterness." },
      { kind: "caffeine", label: "Too much caffeine", sub: "Hojicha", to: "E", why: "Roasted tea has less caffeine than green tea. Nice in the evening." },
      { kind: "matcha", label: "I wanted matcha", sub: "Easy-mix matcha", to: "C", why: "Matcha you can make with no tools at all." },
      { kind: "gift", label: "Not nice enough for a gift", sub: "Organic matcha tin", to: "B", why: "Organic matcha in a small tin — looks great as a gift." }
    ]
  },

  /* ---------- E：富士の一滴 ほうじ茶 ---------- */
  /* 写真・内容量・淹れ方が未確認。パッケージを見て全部埋めてください */
  E: {
    name: "Hojicha (Roasted Green Tea) \"Fuji no Itteki\"",
    nameJa: "富士の一滴 ほうじ茶",
    category: "Roasted green tea",
    image: "images/E.svg",
    price: "",                        // 【要確認】
    catchcopy:
      "Green tea roasted until brown. Toasty aroma, smooth and almost no bitterness. Lower in caffeine than green tea, so it's nice in the evening.",
    taste: [
      { label: "Richness", value: 2 },
      { label: "Bitterness", value: 1 },
      { label: "Caffeine", value: 1 }
    ],
    quickBrew: { leaves: "5 g (2 tsp)", water: "200 ml", tempC: 100, time: "30 sec" },   // 【要確認】
    servings: {
      headline: "About ?? cups",                                                       // 【要確認】内容量 ÷ 1杯の量
      detail: "【要確認】Check the weight on the package and write how many cups it makes."
    },
    steps: [
      "Use freshly boiled water — hot water brings out the roasted aroma.",
      "Put 2 teaspoons of leaves in a teapot (or a mug with a strainer).",
      "Pour the water and wait about 30 seconds.",
      "Pour into cups. Also nice with milk as a \"hojicha latte\"."
    ],
    noTeapot: "No teapot? A mug and a small strainer works fine.",
    goodFor: ["Evening tea", "People who dislike bitterness", "Hojicha latte"],
    storage: "Keep sealed, away from light and heat.",
    staffPhrase: "この商品をください：富士の一滴 ほうじ茶",
    next: [
      { kind: "plain", label: "Too plain / want a fresh taste", sub: "Green tea bags", to: "D", why: "Fresh, grassy green tea — the classic Japanese taste." },
      { kind: "matcha", label: "I wanted matcha", sub: "Easy-mix matcha", to: "C", why: "Matcha you can make with no tools at all." }
    ]
  }
};

/* 一覧ページでの表示順 */
window.PRODUCT_ORDER = ["A", "B", "C", "D", "E"];
