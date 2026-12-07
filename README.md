# Power Hub Website V2

本機審閱版，尚未公開發佈。開發者：廖軒豪 Jason Liao；技術支援與隱私權聯絡：jason798080@gmail.com。

## 開啟網站

可直接用 Chrome 或 Edge 開啟 `index.html`，全部頁面、語言切換及 FAQ 不需要網路或 JavaScript 即可使用。也可以執行同層交付的 `PowerHub_Website_V2_Tools/啟動本機預覽_V2.cmd`（需 Python），網址以啟動視窗顯示為準。

自行啟動 HTTP 預覽：在此資料夾開啟終端機，輸入 `python -m http.server 8766 --bind 127.0.0.1`，再開啟 `http://127.0.0.1:8766/`。結束時在終端機按 Ctrl+C。

## 網站檔案

- `index.html`：繁體中文產品首頁。
- `privacy.html`：完整繁體中文隱私政策審閱稿。
- `support.html`：繁體中文入門與 12 題 FAQ。
- `en/`：以上三頁的完整英文版。語言切換會留在同一類頁面。
- `assets/`：本機 CSS、原生 JavaScript、現有 App Icon、圖示及架構 SVG。
- `.nojekyll`：GitHub Pages 直接提供靜態檔案。
- `robots.txt`、網頁 noindex：目前阻止搜尋索引；不是存取控制。
- `sitemap.xml`：已填入預定 GitHub Pages 網址；尚未建立儲存庫或部署，公開前仍須核對最終網址。

不使用框架、資料庫、會員、CDN、分析工具、追蹤 Cookie 或後端表單。SVG 是架構示意，並非產品介面。產品截圖位置保留，待可公開、已去識別且權利確認的素材備妥。

## 修改與進版

先將整個資料夾複製並命名為 `PowerHub_Website_V3`，再修改 V3，保留 V2。HTML 可直接編輯。此次產生六頁的維護工具另外交付於 `PowerHub_Website_V2_Tools/build_v2.py`，不必上傳至公開網站；工具中的中英文內容可協助一致維護。請勿在後續版本直接執行會寫回 V2 的舊工具。

## 正式公開前

政策生效日期已確認採正式公開當天，目前尚未公開；場館資料保存期限、刪除流程、支援信件保存安排與授權服務提供者資料處理仍待確認。此稿不可直接視為已生效政策或送審保證。

1. 由開發者確認產品文案、視覺風格、全部公開內容、開發者名稱與兩個聯絡信箱。
2. 確認上述資料管理安排，在中英文政策中同步更新並填入生效日期；移除審閱提示。
3. 完成產品實際封存版本的隱私／SDK 行為驗證及 App Store 隱私申報。網站不能代替產品驗證。
4. 確認正式 HTTPS 網址，填入 sitemap 六個頁面的完整網址，以及每頁的 canonical、og:url、og:image（使用絕對 HTTPS 圖片網址）與 hreflang 對應網址。
5. 公開核准後才移除每頁 `noindex,nofollow` 並將 robots.txt 改為 `Allow: /`，加入正式 Sitemap 網址。阻止索引不能保護尚未核准的公開內容。
6. 確認網站託管服務的資料處理描述。上架前維持「即將推出」文字；只有取得正式 App Store 連結後才啟用下載按鈕。

## GitHub Pages 部署（待核准後執行）

1. 登入自己的 GitHub，建立只供網站使用的獨立 Repository，例如 `power-hub-website`。若使用免費公開 Repository，內容將對外公開，請先完成上節確認。
2. 將本資料夾內的網站檔案上傳至 Repository 根目錄，讓 `index.html` 位於根目錄；不要多包一層 `PowerHub_Website_V2`。
3. 不要上傳 iOS／PC 原始碼、PDF、內部審閱資料夾、工具資料夾、診斷檔、憑證或授權資訊。
4. 在 Repository 的 Settings → Pages → Build and deployment，選擇 Deploy from a branch；選 `main` 與 `/(root)`，按 Save。
5. 等待 Pages 顯示正式網址；確認 Enforce HTTPS。設定名稱如有變動，以 GitHub 當時介面為準。
6. 依最終網址更新上節 Metadata 與 Sitemap，重新上傳，再用未登入／無痕視窗驗證首頁、privacy.html、support.html 及 en/ 下三頁。
7. 以手機檢查文字、連結、語言切換、FAQ、mailto 及圖片；確認全站沒有待確認文字、404 或不安全資源。
8. 將實際顯示的 `https://帳號.github.io/Repository/privacy.html` 與 `.../support.html` 提供給 App Store Connect。這只是網址格式示意，目前沒有已部署的 App Store Connect URL。

所有資源及導覽均採相對路徑，可支援 GitHub Pages 子目錄，不需建置步驟。自訂網域不是必要條件。

參考：[GitHub Pages 建站](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)、[HTTPS 設定](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)、[Apple 隱私政策要求](https://developer.apple.com/app-store/review/guidelines/#privacy)。


