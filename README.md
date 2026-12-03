# 尋聖之旅 · Sacred Journey

香港中文大學 GEYS4010 Group A09 的故事地圖與社區文化檔案。

[尋聖之旅正式網站](https://winstonfang05.github.io/geys4010-sacred-journey/)是目前的發布入口。舊測試連結會自動轉往正式網站，保留語言參數及故事路徑。

## 本機預覽

在倉庫目錄執行 `python3 -m http.server 8080 --bind 127.0.0.1`，然後開啟 [本機預覽](http://127.0.0.1:8080)。網站是靜態 HTML、CSS 和 JavaScript，沒有套件安裝或建置步驟。開啟時需要 HTTP 伺服器來載入 JavaScript 模組。

## 網站功能

- 繁體中文和英文，地區示意圖、故事搜尋和分類。
- 31 篇公開資料故事與 2 篇小組活動紀錄。每篇區分資料來源與待核事項，並提供固定故事連結，例如 `#story/tin-chun`。
- 故事頁可以開啟「分享線索」並帶入地點。正式表單未設定時只下載本機草稿，已有地點的草稿附故事編號和連結。正式收件及發布流程見 [投稿與審核](docs/contribution-intake.md)。

故事內容與文案放在 `stories.js`。地圖使用 Leaflet 與 OSM，羅盤 SVG 保留為原型素材。新故事可沿用現有的 ID、地區、雙語內容及來源欄位。選址、位置公開和資料審核的依據見 [產品方向](docs/product-brief.md)。

更新了一版產品方向在 [產品方向更新](docs/product-brief-updated.md)。


## 地圖升級（GitHub Pages 已發布）

本版維持無建置步驟的靜態網站，使用本機 vendored Leaflet 1.9.4
（BSD-2-Clause，見 `vendor/leaflet/LICENSE`）及 OpenStreetMap 圖磚。
`map-config.js` 設定圖磚服務與香港概覽，概覽中心不是任何故事的坐標。
不要批次下載或預取圖磚；保留畫面上的署名、正常瀏覽器 Referer 與 HTTP 快取。
OSM 公共圖磚屬 best-effort，不保證可用；大量流量上線前須評估其他供應商。

`stories.js` 的 `location` 預設為未核實。只有同時具備數值 `lat`/`lng`、
`status: 'verified'`、`publish: true`、`precision: 'exact'`、
`verifiedAt: 'YYYY-MM-DD'` 及 `source` 的資料可生成精確標記和路線連結。
`precision: 'area'` 則必須另有雙語 `label`，只生成標明大致區域的故事入口，不提供精確導航。
這些欄位須由實際資料核驗及公開許可支持，不能只為顯示標記而填寫。
31 則故事使用公開地圖的區域參考點。故事資料分別放在 `original-stories.js`、`new-territories-stories.js` 和 `production/urban-stories.js`。參考點的來源及查核日期見故事詳情。青山禪院和沙橋村、流浮山實地考察在地圖上以星號標示。

搜尋及分類更新列表，也同步突出地圖匹配標記；不隱藏其他已核實地點，
以遵循新版產品規格「地圖仍可找到全部公開地點」。
本批不實作評分後台、管理統計、投稿表單或分享圖；原有離線模板仍保留。

檢查：`node --test automated-tests/map.test.mjs`、`python3 automated-tests/static-check.py`。
瀏覽器檢查腳本 `automated-tests/browser.cjs` 需要 Playwright 與 Chromium；先啟動
`python3 -m http.server 8765 --bind 127.0.0.1`。當前環境未能啟動瀏覽器，視覺與真實互動驗收尚未完成。
