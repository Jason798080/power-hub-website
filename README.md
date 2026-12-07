# Power Hub Website V4

正式公開前的候選版。私有儲存庫：https://github.com/Jason798080/power-hub-website 。網站尚未公開，GitHub Pages 未啟用。

## 已確認的資料管理政策

- 場館車位、連線及使用紀錄：由各場館依其資料管理政策決定保存及刪除方式；由場館管理員（PC 管理者／教練）受理查詢及刪除申請，開發者提供技術協助。PC V54 沒有統一歷史 Session 自動清除期限，不承諾固定天數或自動刪除。
- 一般支援郵件：案件結案後保留 90 天，再由開發者人工刪除。
- 含個資附件及診斷影像：案件結案後 30 天內由開發者人工刪除；不適用一般郵件的較長保留期限。
- Coach Board 授權驗證：由開發者廖軒豪 Jason Liao 個人管理，使用 Google 試算表與 Apps Script。授權紀錄於授權到期後保留一年，再由開發者人工刪除，查詢與刪除申請也由開發者受理。與手機即時影像傳輸分開處理。
- 政策生效日期：採網站實際正式公開當天，目前尚未填入。

以上已同步至中英文隱私政策與技術支援 FAQ。此次確認的是人工管理政策，不代表替既有 iOS／PC 程式新增自動刪除功能。沒有修改產品程式。

## 本機預覽與後續版本

使用瀏覽器開啟 index.html，或執行同層交付的 PowerHub_Website_V4_Tools/啟動本機預覽_V4.cmd（需 Python）。也可在網站資料夾執行 `python -m http.server 8766 --bind 127.0.0.1`，開啟 http://127.0.0.1:8766/；結束時按 Ctrl+C。

保留 V1、V2、V3。後續修正請另存 V5，並更新對應工具路徑，避免覆寫舊版本。工具與審閱報告在網站資料夾之外，不上傳至公開網站。

## 正式公開

本版維持審閱提示、noindex 及 robots Disallow。這些索引設定不是存取控制，儲存庫目前仍為 Private。

使用者確認本版政策與公開內容後，依實際公開日填入生效日期，移除審閱提示、更新託管資訊與索引設定。核對正式 sitemap、canonical、hreflang 及 Open Graph，才進行 GitHub Pages 與 HTTPS 公開部署。只有實際部署且完成未登入存取驗證後，才提供可用的 App Store Connect 網址。

預定 Pages 基底為 https://jason798080.github.io/power-hub-website/ ，目前沒有已發佈網站。啟用路徑為 GitHub Repository → Settings → Pages → Deploy from a branch → main → /(root)，以帳號與當時介面可用選項為準。此儲存庫只放網站候選檔案，不放產品原始碼、憑證、診斷檔或內部文件。

正式 App Store 下載連結待上架後才加入。V75 的 SDK／Archive 驗證與商店隱私申報仍屬產品上架工作，網站不能代替這些驗證。

參考：[GitHub Pages 建站](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[HTTPS 設定](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)。
