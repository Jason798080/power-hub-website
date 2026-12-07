# Power Hub Website V5 Official Release

Power Hub 官方靜態網站，HTML5／CSS3／原生 JavaScript。開發者：廖軒豪 Jason Liao。技術支援及隱私權聯絡：jason798080@gmail.com。

## 正式網址與頁面

- 首頁：https://jason798080.github.io/power-hub-website/
- 隱私權政策：https://jason798080.github.io/power-hub-website/privacy.html
- 技術支援：https://jason798080.github.io/power-hub-website/support.html
- 英文版：en/index.html、en/privacy.html、en/support.html。

既有 index.html、privacy.html、support.html 與 en/ 下的檔案路徑均保留；首頁 canonical 使用根網址及 en/。網站由 GitHub Pages 提供 HTTPS 託管。每頁均可獨立開啟，使用相對路徑載入網站資源。

## V5 內容

移除審閱標示；隱私政策生效日期為 2026 年 12 月 7 日。完整揭露場館管理政策、支援郵件結案後 90 天、含個資附件及診斷影像結案後 30 天內人工刪除，以及授權到期後一年人工刪除授權紀錄。GitHub Pages 訪客資訊依目前正式託管狀態說明。

首頁與支援頁簡化授權說明，保留須搭配已完成設定且可用的 Windows Coach Board 接收端之條件。免費下載僅指 Power Hub 手機端。隱私政策保留 Google Sheets／Apps Script 授權服務及必要資料處理揭露。

首頁產品截圖區暫不輸出，取得正式素材後再加入。App Store 維持即將推出，沒有可點擊下載連結。

## 本機預覽

以瀏覽器開啟 index.html；或在網站資料夾執行 `python -m http.server 8766 --bind 127.0.0.1`，開啟 http://127.0.0.1:8766/，結束時按 Ctrl+C。同層另交付 PowerHub_Website_V5_Tools/啟動本機預覽_V5.cmd，可自動選取可用本機連接埠並開啟瀏覽器。

主要內容、語言切換、導覽與 FAQ 不依賴 JavaScript。沒有會員、後端、資料庫、分析工具、追蹤 Cookie、CDN 或聯絡表單。favicon、App Icon 與 SVG 皆由本站提供。

## 發佈與維護

V5 已由使用者確認提交部署。僅更新既有 Jason798080/power-hub-website 的網站檔案，不變更儲存庫、GitHub Pages 位址或既有頁面路徑。正式網站的實際版本與部署狀態，以 main 提交及 GitHub Pages 部署紀錄為準。

robots.txt 允許索引並指向正式 sitemap；六頁有 canonical、hreflang、Open Graph 與正確 HTTPS 基底。發布後以未登入視窗驗證六頁、圖片、樣式、FAQ、語言切換與 mailto，並確認 GitHub Pages 部署完成。

V1 至 V4 保留；後續修正另存 V6，並調整對應維護工具路徑。網站儲存庫不放入維護工具、檢查報告、iOS／Windows 產品原始碼、憑證、Token、授權密鑰或診斷檔。產品程式不在本專案修改範圍。

參考：[GitHub Pages 資料處理](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)、[GitHub 隱私聲明](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)。
