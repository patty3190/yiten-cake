# 憶點甜 網站

純靜態網站（HTML + CSS + JS），不用安裝任何東西，可直接部署到 Cloudflare Pages。

## 檔案
- `index.html` 頁面結構
- `styles.css` 樣式與動畫
- `app.js` 選單選項、中英文字、作品集清單、詢價格式
- `images/logo.jpg` Logo（從截圖裁切，建議換成原始高解析 Logo，檔名不變即可）
- `images/cake-crown-feather.jpg` 首頁大圖（從截圖裁切，可換成原圖）
- `images/gallery/` 作品集照片

## 常見修改
- **新增作品照**：把照片放進 `images/gallery/`，再到 `app.js` 的 `GALLERY` 加一行 `{src:'檔名.jpg', zh:'中文名稱', en:'English name'}`。
- **改文字**：`app.js` 最上面的 `T.zh`（中文）和 `T.en`（英文）。
- **常用食材說明**：`app.js` 裡的 `ingBody`（目前是待補文字）。
- **取貨方式選項**：`app.js` 裡 `OPTS.pick`。

## 部署到 Cloudflare Pages
1. 登入 https://dash.cloudflare.com → Workers & Pages → Create → Pages → **Upload assets**（直接上傳）。
2. 專案名稱例如 `yidiantian`，把整個資料夾（含 index.html 與 images）拖進去 → Deploy。
3. 完成後網址會是 `https://yidiantian.pages.dev`；之後要更新，在同一專案按 **Create new deployment** 再上傳一次。
4. 要用自己的網域：專案 → Custom domains → Set up a custom domain。

（若之後放到 GitHub，也可選 Connect to Git，Build command 留空、Output directory 填 `/`。）
