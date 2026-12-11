# Tea & Dashi Guide（インバウンド向け商品ガイド・プロトタイプ）

棚のQRコードから開く、スマホ向けの英語商品ガイド。サーバー不要の静的サイトなので、GitHub Pages / Netlify に無料で置けます。

## ファイル構成

```
tea-guide/
├── index.html          … 入口（このページ1枚で一覧と全商品ページを表示）
├── css/style.css       … 見た目（先頭の :root で色を一括変更）
├── js/
│   ├── config.js       … 店名・計測サービスの設定   ← 設定するのはここ
│   ├── products.js     … 商品データ（A〜D）           ← 差し替えるのはここ
│   ├── analytics.js    … 計測（GA4 / GoatCounter 切り替え）
│   └── app.js          … 画面の組み立て（通常は触らない）
├── images/A〜D.svg     … 仮画像（実写真に差し替え）
└── tools/qr.html       … 棚用QRコードを作って印刷するスタッフ用ページ
```

## URLの仕組み

| URL | 表示 |
|---|---|
| `…/` | 一覧 |
| `…/?p=A` | 商品A |
| `…/?p=A&src=qr` | 商品A（QR経由としてカウント）← QRにはこれを入れる |
| `…/?p=E&from=D&via=bitter` | Dの「Too bitter」ボタンで来たE（自動で付く） |

`src` `from` `via` は計測後にURLから自動で消えるので、リロードしても二重カウントされません。

## 計測されるイベント

| イベント名 | 意味 |
|---|---|
| `view_A` | 商品Aのページ表示（合計） |
| `scan_A` | 商品AのQRから来た数 |
| `tap_bitter_D_E` | Dで「Too bitter（苦すぎる）」を押してEへ移動＝Dを選ばなかった理由 |
| `staff_A` | Aで「Show this to staff」を押した（購入意思。1タブ1回まで） |

## ローカルで確認

```
cd tea-guide
python3 -m http.server 8000
```
→ `http://localhost:8000/?p=A&src=qr&debug=1` を開くと画面下に送信イベントが出ます（`?debug=0` で解除）。

## 公開（GitHub Pages）

1. GitHubで新しいリポジトリ（例: `tea-guide`、Public）を作成
2. このフォルダの中身をアップロード（index.html がリポジトリ直下に来るように）
3. Settings → Pages → Source: `Deploy from a branch`、Branch: `main` / `(root)` → Save
4. 数分後 `https://ユーザー名.github.io/tea-guide/` で公開
5. `https://ユーザー名.github.io/tea-guide/tools/qr.html` を開いて QR を作成・印刷

Netlify の場合は https://app.netlify.com/drop にフォルダをドラッグするだけでも公開できます。
