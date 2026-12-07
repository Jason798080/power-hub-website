# Power Hub Website V3

政策草稿，存放於私有儲存庫，尚未公開網站。開發者：廖軒豪 Jason Liao；技術支援與隱私權聯絡：jason798080@gmail.com。

## V3 政策更新

中英文隱私政策與支援 FAQ 已採用：場館端車位、連線與使用紀錄，由各場館依其資料管理政策決定保留期限及刪除方式。查詢或刪除請聯絡使用該系統的場館；場館管理員（PC 管理者／教練）受理，開發者提供技術協助。

PC V54 沒有統一的歷史 Session 自動刪除期限，網站不承諾固定天數或自動清除。場館端診斷影像、串流檔、日誌及備份亦應向場館確認管理政策。

另外寄給開發者的支援 Email、附件及診斷影像，與即時投影和場館端保存的資料分開處理；其保存與刪除安排仍待確認。未將建議的 30 天、90 天寫成已採行的承諾，也未確認授權服務管理方。

## 本機預覽與維護

可直接以瀏覽器開啟 index.html，或執行同層交付的 PowerHub_Website_V3_Tools/啟動本機預覽_V3.cmd（需 Python）。亦可在網站資料夾執行 `python -m http.server 8766 --bind 127.0.0.1`，再開啟 http://127.0.0.1:8766/；結束時按 Ctrl+C。

繁中與英文各有首頁、privacy.html、support.html。導覽、語言切換與 FAQ 不依賴 JavaScript。資源均為本機檔案，沒有分析工具、追蹤 Cookie、會員或表單。canonical、hreflang、Open Graph 與 sitemap 使用預定 GitHub Pages 網址，但這些設定不表示網站已上線。

V1、V2 保留。後續程式修改請另存 PowerHub_Website_V4，更新對應工具路徑後再執行；不要執行舊版工具覆寫既有版本。

## GitHub 與公開部署

儲存庫：https://github.com/Jason798080/power-hub-website 。目前為 Private，GitHub Pages 未啟用。儲存庫僅放網站公開候選檔案，不放 iOS／PC 原始碼、維護工具、審閱文件、憑證、診斷檔或產品 PDF。

正式公開前，須確認支援 Email／附件保存與刪除安排、授權服務管理方及資料處理，然後同步中英文政策。政策生效日採實際正式公開當天，目前不填日期。

確認最終託管方式與網址後，移除政策草稿與待確認文字，核對網站訪客資訊、sitemap 與 Metadata。取得公開確認後，才調整儲存庫可見性、移除 noindex 與 robots Disallow，啟用 Pages 與 HTTPS。索引設定不是存取控制。

GitHub Pages 設定路徑為 Repository → Settings → Pages → Build and deployment → Deploy from a branch → main → /(root)。實際可用選項仍以帳號與 GitHub 介面為準。部署完成後須以未登入視窗驗證六頁 HTTP、HTTPS、連結、圖片、語言與 FAQ，通過後才提供 App Store Connect 正式網址。

上架前仍維持「即將推出」，正式 App Store 網址確認後才加入下載按鈕。V75 SDK／Archive 驗證及商店隱私申報是產品上架事項，本網站不代替那些驗證。

參考：[GitHub Pages 建站](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[HTTPS 設定](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)。
