/* =========================================================
   商品データ（ここを書き換えれば内容が変わります）
   ---------------------------------------------------------
   ・キー（"A" など）が URL の ?p=A に対応します。
     QRコードを印刷した後はキーを変えないでください。
   ・"next" は「合わなかった理由」ボタン。label=理由、to=おすすめ先、why=移動先ページの上に出る一言。
     kind は計測イベント名になります（英小文字のみ。tap_bitter_D_E のように記録）。
   ・taste の value は 0〜5 の整数。
   ・price は「店頭の税込価格」を入れる（空 "" なら表示されません）。
   ・tasting: true にした商品だけ、ページ上部に「Free tasting available」の案内が出ます。
   ・【要確認】と書いた所は、パッケージ裏の表示を見て正しい値に直してください。
   ・説明文はメーカーサイトの文章をコピーせず、自分の言葉で書いています。
   ========================================================= */

window.PRODUCTS = {
  /* ---------- A：宇治抹茶 100g（Towa Kanbutu） ---------- */
  A: {
    name: "Uji Matcha 100g",
    nameJa: "宇治抹茶 100g",
    category: "Matcha (ceremonial grade)",
    tasting: false,                   // 試飲できる商品は true にする
    image: "",                        // 写真を入れるときは "images/A.jpg"
    price: "",                        // 【要確認】店頭の税込価格 例: "¥3,000 (tax incl.)"
    catchcopy:
      "Matcha from Uji, Kyoto — the most famous matcha region in Japan. Bright green, smooth and well balanced, with only a little bitterness. A big 100 g pack, so it's the best value if you drink matcha often.",
    taste: [
      { label: "Richness", value: 4 },
      { label: "Bitterness", value: 2 },
      { label: "Caffeine", value: 4 }
    ],
    quickBrew: { leaves: "2 g (1 tsp)", water: "70 ml", tempC: 80, time: "Whisk 15 sec" },
    servings: {
      headline: "About 50 cups",
      detail: "One 100 g pack makes about 50 cups of matcha (2 g per cup). Enough for about 3–4 weeks at 2 cups a day."
    },
    steps: [
      "Sift 1 level teaspoon (about 2 g) of matcha into a wide cup or bowl. Sifting stops lumps.",
      "Boil water and let it cool a little, to about 80°C / 176°F. Pour 70 ml into the bowl.",
      "Whisk fast in a \"W\" or \"M\" shape (not in circles) for about 15 seconds, until fine foam covers the top.",
      "Drink it right away. For a latte: make the matcha the same way with only 30 ml of water, then add 150 ml of warm or cold milk."
    ],
    noTeapot: "No bamboo whisk? A small electric milk frother works well. Or shake matcha and water in a sealed bottle. If you want no tools at all, see the easy-mix matcha below.",
    goodFor: ["Daily matcha", "Matcha latte", "Baking & desserts"],
    storage: "After opening, close tightly and keep in the fridge. Use within about 1 month — matcha loses its color and aroma quickly.",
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
    category: "Organic matcha (JAS certified)",
    tasting: false,                   // 試飲できる商品は true にする
    image: "",                        // 写真を入れるときは "images/B.jpg"
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Certified organic matcha from Fujieda, in the mountains of Shizuoka. Grown without chemical pesticides or fertilizers. Gentle and slightly sweet, with a soft aroma. It comes in a small, pretty tin — a great souvenir or gift.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 2 },
      { label: "Caffeine", value: 4 }
    ],
    quickBrew: { leaves: "2 g (1 tsp)", water: "70 ml", tempC: 80, time: "Whisk 15 sec" },
    servings: {
      headline: "About 10 cups",
      detail: "One 20 g tin makes about 10 cups of matcha (2 g per cup). A good size for trying matcha for the first time."
    },
    steps: [
      "Sift 1 level teaspoon (about 2 g) of matcha into a wide cup or bowl.",
      "Pour 70 ml of hot water, cooled to about 80°C / 176°F.",
      "Whisk fast in a \"W\" shape for about 15 seconds until foamy.",
      "Enjoy it as it is, or add milk for a latte."
    ],
    noTeapot: "No bamboo whisk? A small milk frother works too. Keep the tin after you finish — many people reuse it.",
    goodFor: ["Souvenir / gift", "Organic food lovers", "First time trying matcha"],
    storage: "Best before: 12 months from production (date printed on the tin). After opening, keep it closed in the fridge and use soon.",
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
    category: "Instant matcha (no sugar)",
    tasting: true,                    // 試飲できる商品は true にする
    image: "",                        // 写真を入れるときは "images/C.jpg"
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Matcha by Tsujiri, a Uji tea house founded in 1860. It comes as fine granules that dissolve in cold water or milk — no lumps, no whisk. Only matcha and dietary fiber, no sugar, so you can also use it for baking and cooking.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 2 },
      { label: "Sweetness", value: 0 }
    ],
    quickBrew: { leaves: "1 tsp (2 g)", water: "150 ml", tempC: 0, time: "Stir 10 sec" },  // 【要確認】袋裏の使用量
    servings: {
      headline: "About 15 drinks",                                                   // 【要確認】30g ÷ 1杯の量
      detail: "One 30 g bag makes about 15 drinks (about 2 g each). Add more if you like it stronger."
    },
    steps: [
      "Put 1 teaspoon into a glass, a mug or a water bottle.",
      "Add 150 ml of water or milk. Cold or hot — both are fine.",
      "Stir or shake for about 10 seconds. That's it!",
      "Want it sweet? Add sugar or honey. You can also mix it into pancakes, cookies, yogurt or ice cream."
    ],
    noTeapot: "No tools needed at all. Good for hotel rooms and while traveling.",
    goodFor: ["Iced matcha latte", "Baking & cooking", "Travelers (no tools)"],
    storage: "Close the zipper tightly after opening. Keep away from heat, light and moisture.",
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
    tasting: true,                    // 試飲できる商品は true にする
    image: "",                        // 写真を入れるときは "images/D.jpg"
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Certified organic green tea (sencha) from Shizuoka, made only from the first harvest of the year — the most flavorful leaves. Fresh, grassy taste with a little bitterness. Just put a bag in your cup.",
    taste: [
      { label: "Richness", value: 3 },
      { label: "Bitterness", value: 3 },
      { label: "Caffeine", value: 3 }
    ],
    quickBrew: { leaves: "1 bag", water: "150 ml", tempC: 80, time: "1 min" },  // 【要確認】袋裏の淹れ方
    servings: {
      headline: "15 bags = 15–30 cups",
      detail: "One bag makes one cup. You can use the same bag a second time for a lighter cup."
    },
    steps: [
      "Boil water and let it cool for 1–2 minutes (about 80°C / 176°F). Too hot water makes green tea bitter.",
      "Put 1 tea bag in a cup and pour 150 ml of the water.",
      "Wait about 1 minute. Move the bag gently up and down, then take it out.",
      "Cold brew: put 1 bag in 500 ml of cold water and leave it in the fridge for 1–2 hours."
    ],
    noTeapot: "No teapot needed — a mug is enough. Easy to make in a hotel room.",
    goodFor: ["Hotel room / office", "Everyday tea", "Organic food lovers"],
    storage: "Best before: 12 months from production. Keep sealed, away from light, heat and moisture.",
    staffPhrase: "この商品をください：有機緑茶ティーバッグ",
    next: [
      { kind: "bitter", label: "Too bitter", sub: "Hojicha", to: "E", why: "Roasted tea — smooth, with almost no bitterness." },
      { kind: "caffeine", label: "Too much caffeine", sub: "Hojicha", to: "E", why: "Roasted tea has less caffeine than green tea. Nice in the evening." },
      { kind: "matcha", label: "I wanted matcha", sub: "Easy-mix matcha", to: "C", why: "Matcha you can make with no tools at all." },
      { kind: "gift", label: "Not nice enough for a gift", sub: "Organic matcha tin", to: "B", why: "Organic matcha in a small tin — looks great as a gift." }
    ]
  },

  /* ---------- E：富士の一滴 ほうじ茶 ---------- */
  /* 【仮】一般的なほうじ茶（茶葉100g）として作成。パッケージを確認したら
     内容量・杯数・淹れ方・price を実物に合わせて直してください */
  E: {
    name: "Hojicha (Roasted Green Tea) \"Fuji no Itteki\"",
    nameJa: "富士の一滴 ほうじ茶",
    category: "Roasted green tea",
    tasting: true,                    // 試飲できる商品は true にする
    image: "",                        // 写真を入れるときは "images/E.jpg"
    price: "",                        // 【要確認】店頭の税込価格
    catchcopy:
      "Green tea roasted over high heat until it turns brown. Toasty, nutty aroma and a smooth taste with almost no bitterness. Lower in caffeine than green tea, so it's popular after meals and in the evening.",
    taste: [
      { label: "Richness", value: 2 },
      { label: "Bitterness", value: 1 },
      { label: "Caffeine", value: 1 }
    ],
    quickBrew: { leaves: "3 g (2 tsp)", water: "150 ml", tempC: 95, time: "30 sec" },  // 【仮】一般的な淹れ方
    servings: {
      headline: "About 30 cups",                                                     // 【仮】100g ÷ 3g
      detail: "A 100 g bag makes about 30 cups (150 ml each). Roasted leaves are light and fluffy, so use heaped teaspoons."
    },
    steps: [
      "Use freshly boiled water (about 95°C / 203°F). Very hot water brings out the roasted aroma — no need to cool it.",
      "Put 2 heaped teaspoons (about 3 g) of leaves into a teapot, or a mug with a strainer.",
      "Pour 150 ml of the water and wait only about 30 seconds.",
      "Pour every last drop into the cup. You can brew the same leaves once more."
    ],
    noTeapot: "No teapot? A mug and a small strainer works fine. Try it with warm milk and a little sugar for a \"hojicha latte\", or cold-brewed in the fridge in summer.",
    goodFor: ["After meals / evening", "People who dislike bitterness", "Hojicha latte"],
    storage: "Keep sealed, away from light, heat and moisture. Best within 1 month after opening, while the aroma is strong.",
    staffPhrase: "この商品をください：富士の一滴 ほうじ茶",
    next: [
      { kind: "plain", label: "Too plain / want a fresh taste", sub: "Green tea bags", to: "D", why: "Fresh, grassy green tea — the classic Japanese taste." },
      { kind: "matcha", label: "I wanted matcha", sub: "Easy-mix matcha", to: "C", why: "Matcha you can make with no tools at all." }
    ]
  }
};

/* 一覧ページでの表示順 */
window.PRODUCT_ORDER = ["A", "B", "C", "D", "E"];
