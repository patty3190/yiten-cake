# 憶點甜 網站

純靜態網站（HTML + CSS + JS），不用安裝任何東西，可直接部署到 Cloudflare Pages。

## 檔案
- `index.html` 頁面結構
- `styles.css` 樣式與動畫
- `sticker.css`、`sticker.js` 貼紙牆外觀、小插畫和蛋糕小火車
- `app.js` 選單選項、中英文字、作品集清單、詢價格式
- `images/logo.jpg` Logo（從截圖裁切，建議換成原始高解析 Logo，檔名不變即可）
- `images/cake-crown-feather.jpg` 首頁大圖（從截圖裁切，可換成原圖）
- `images/gallery/` 作品集照片
- `images/sky.webp` 小火車的天空（Unsplash 照片 photo-1595865749889-b37a43c4eba4，已調亮並接成可循環）
- `images/cut/` 去背的蛋糕照片（.webp），用在造型選項和蛋糕小火車

## 用後台編輯（Pages CMS）
文字、選項、作品集都放在 `content/` 資料夾，後台設定在 `.pages.yml`。
1. 打開 https://app.pagescms.org ，用 GitHub 帳號登入。
2. 第一次會要求安裝 Pages CMS 的 GitHub App，選擇 `yiten-cake` 這個 repo 即可。
3. 進入 `yiten-cake` 之後，左邊有三個區塊：
   - **作品集照片**：新增、刪除、排序照片，填中英文名稱。
   - **選單選項**：送給誰、造型、口味、夾層、尺寸、配色、飲食需求、過敏原、取貨方式。
   - **網站文字**：每段文字的中文和英文、首頁大圖。
4. 按 Save 存檔後，Cloudflare 會自動重新部署，大約 1 分鐘網站就更新。

小提醒：選項裡的「代號」是程式在用的，既有的請不要改；新增選項時填一個不重複的英文即可。蛋糕體的 `chiffon` 代表戚風，選到它才會顯示夾層。

## 部署到 Cloudflare Pages（連接 GitHub，自動更新）
1. 登入 https://dash.cloudflare.com → Workers & Pages → Create → Pages → **Connect to Git**。
2. 授權 GitHub，選 `patty3190/yiten-cake`。
3. Framework preset 選 None，Build command 留空，Build output directory 填 `/`，按 Save and Deploy。
4. 完成後網址是 `https://<專案名稱>.pages.dev`。之後在後台或 GitHub 改內容，都會自動更新網站。
5. 要用自己的網域：專案 → Custom domains。
