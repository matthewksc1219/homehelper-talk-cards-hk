# 家傭溝通圖卡 HomeHelper Talk Cards HK

圖卡配合**廣東話 / Tagalog / Bahasa Indonesia** 三語對照，俾僱主同外傭姐姐**雙向**溝通：邊個都可以揀卡、俾對方睇大字、或者讀出嚟。

**冇廣告 · MIT 開源 · 免費，任何人都可以用 · 唔使帳號 · 資料只存喺裝置**

線上版：https://matthewksc1219.github.io/homehelper-talk-cards-hk/

## 定位

官方手冊同翻譯 App 之間嘅日常溝通橋：唔教書、唔管理、唔監控，只幫同住一屋嘅人互相講清楚、聽得明、被尊重。

- ✅ 雙向短語：僱主想講、姐姐想講（休息、唔舒服、想聯絡家人、求助都有卡）
- ✅ 八大分類＋五個場景包（覆診就醫、接送家人、節日假期、家居維修、買餸街市）共 105 張圖卡，大圖示大字，撳卡全屏俾對方睇
- ✅ 面對面分屏：上半倒轉俾對方睇、下半自己睇，兩邊可朗讀；⚡ 快速回應 10 句一撳全屏大字
- ✅ 組句條（進階）：多張卡順序朗讀、儲存組合；🐢 慢速跟讀；錯譯回報只存裝置、可匯出 JSON
- ✅ 粵語拼音 Jyutping 全卡連聲調（可開關、拼音搜尋、列印可選）；NGO 資源連結（Enrich HK、外勞事工中心等，核實官方 URL）
- ✅ 朗讀（裝置內置語音：廣東話 zh-HK、Tagalog fil-PH、Bahasa id-ID；有冇聲視乎裝置）
- ✅ ✍️ 打字俾對方睇：圖卡冇嗰句就自己打字放大全屏、朗讀／慢慢讀、最近打過 10 句可刪可清；唔翻譯、唔上傳、唔入匯出檔。卡面同打字句都可複製（只複製，唔自動傳送）
- ✅ 搜尋、收藏、最近用過、自訂圖卡（匯出／匯入 JSON）、列印圖卡貼雪櫃門
- ✅ 一般模式（大字大掣）＋進階模式（自訂、設定）；大字體、高對比、減少動畫、語速
- ✅ 介面繁體中文／简体中文／English 即時切換；首次開啟需要網絡，之後離線可用（PWA）
- ❌ 唔做糧單、考勤、監控、評分；唔提供法律或醫療意見

權益、合約、假期等問題，請以勞工處官方資料為準：
[外籍家庭傭工專題網站](https://www.fdh.labour.gov.hk/tc/home.html) ·
[廣東話手冊](https://www.fdh.labour.gov.hk/tc/clm.html) ·
[僱傭事宜](https://www.labour.gov.hk/tc/plan/iwFDH.htm)

## 私隱

零後端、零追蹤、冇廣告。收藏、自訂圖卡同設定只存喺你部裝置嘅 localStorage，唔會上傳。匯出檔只包自訂圖卡、收藏同設定。本程式唔用任何 API Key，亦唔需要 AI。

## 開發

單一 `index.html`（內嵌 CSS/JS），無建置步驟，任何靜態伺服器或直接開檔都用到（離線快取需 http/https）。

```bash
node tests/run-tests.js        # 單元測試（內容完整性、三語、篩選、匯出入、版本比較）
python3 tests/browser_test.py  # headless Chromium 多尺寸截圖 + 溢出檢查 + 頁內 autotest
```

產品比較見 [docs/product-comparison.md](docs/product-comparison.md)。

## 授權

MIT License。圖示為本項目自製（SVG + PNG），圖卡 emoji 為裝置字型顯示。譯文為日常溝通用，未經母語者全面核實，唔肯定嘅卡標有「待母語核實」；歡迎母語者經 GitHub Issues 指正。
