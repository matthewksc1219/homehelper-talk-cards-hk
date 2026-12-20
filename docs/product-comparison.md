# 產品比較：家傭溝通圖卡 HomeHelper Talk Cards HK

- 查閱日期：2026-12-20
- 本程式定位：圖卡 + 廣東話／Tagalog／Bahasa Indonesia 雙向溝通；尊重外籍家庭傭工作為勞工同溝通對等一方；**唔做糧單、考勤、監控**；冇廣告、MIT 開源、PWA。
- 方法：只用公開網頁搜尋同公開頁面核實。事實同推論分開；攞唔到標「未取得」，唔估。價格引用來源所列幣值，唔當香港售價。

## 核實咗嘅官方連結（2026-12-20 查閱）

| 資源 | URL |
|---|---|
| 勞工處外籍家庭傭工專題網站 | https://www.fdh.labour.gov.hk/tc/home.html |
| 勞工處《外籍家庭傭工廣東話手冊》 | https://www.fdh.labour.gov.hk/tc/clm.html |
| 勞工處「外籍家庭傭工僱傭事宜」 | https://www.labour.gov.hk/tc/plan/iwFDH.htm |
| 入境事務處「外籍家庭傭工網上服務」 | http://www.immd.gov.hk/hkt/fdh.html |

程式只連結以上官方頁，唔複製官方手冊內容（再用授權未取得）。

## 事實（附來源）

### 1. 勞工處專題網站 + 《廣東話手冊》
一站式聘用資訊、刊物、短片，備多種外傭母語版本；列明標準合約（ID 407）、住宿膳食醫療保障、免費諮詢調停、外傭熱線 2157 9537。手冊涵蓋基本詞彙、常用短語、日常工作用語，附拼音同語音檔，分六單元，全書 PDF 35.9 MB 可逐單元下載。免費；再用授權未取得。
來源：https://www.fdh.labour.gov.hk/tc/home.html 、https://www.fdh.labour.gov.hk/tc/clm.html 、https://www.labour.gov.hk/tc/plan/iwFDH.htm

### 2. 入境事務處網上服務
簽證、續約、轉換僱主、電子簽證、終止合約通知等行政手續，唔係日常溝通工具，涉及個人資料。
來源：http://www.immd.gov.hk/hkt/fdh.html

### 3. Cboard（開源 AAC）
圖符 + 文字轉語音，Web／Android／iOS／Windows，圖符來自 Mulberry、ARASAAC、Global Symbols，40+ 語言（視乎裝置語音）；語言清單有 Cantonese、Tagalog，印尼語未取得；官方稱幾乎所有語言係機器翻譯、未經母語審核。程式 GPLv3；Mulberry CC BY-SA 4.0；ARASAAC CC BY-NC-SA 4.0。私隱政策稱註冊收集姓名電郵年齡及 IP 推算位置；Access 版稱匿名、唔使帳號。免費。
來源：https://github.com/cboard-org/cboard 、https://acecentre.org.uk/language-library/cboard-aac

### 4. Avaz AAC（商業）
圖片／打字組句發聲，40,000+ 圖、高對比、雲端備份。語言未見廣東話／Tagalog／Bahasa。美國 App Store：14 日試用，訂閱 US$9.99/月、US$99.99/年，終身 US$199.99–299.99（唔係香港售價）。iOS／Android，專有軟件。
來源：https://apps.apple.com/us/app/avaz-aac/id909574843

### 5. Proloquo2Go（商業）
符號式 AAC，雙語即時切換；語言 English／Spanish／French／Dutch，未見三語。美國 App Store US$249.99 一次過 + 內購。iOS，專有軟件。
來源：https://apps.apple.com/us/app/proloquo2go-aac/id308368164

### 6. Google Translate 對話模式
兩人輪流講、語音播放加文字、自動偵測語言，70+ 語言包括 Indonesian、Tagalog、中文繁簡，**未列 Cantonese 為獨立語言**；文字翻譯則有 Cantonese。一般手機對話需網絡，離線即時翻譯限指定 Pixel。免費；私隱一手條文未取得。
來源：https://support.google.com/translate/answer/6142474

### 7. Microsoft Translator
Cantonese (Traditional)、Filipino、Indonesian 三者均標示支援文字／語音／文字轉語音；分屏對話、可下載語言包離線譯文字。免費個人使用；私隱細節未取得。
來源：https://www.microsoft.com/en-us/translator/languages/

### 附：ARASAAC 圖符授權
CC BY-NC-SA：非牟利、註明來源、衍生相同授權；商業使用須另行書面授權。與 MIT 混用要小心，本程式因此用自製圖示 + emoji，唔用第三方圖符庫。
來源：https://arasaac.org/terms-of-use

## 逐項比較

| 項目 | 勞工處網站+手冊 | 入境處服務 | Cboard | Avaz | Proloquo2Go | Google Translate | MS Translator | 本程式 |
|---|---|---|---|---|---|---|---|---|
| 功能 | 權益資訊、廣東話短語+語音 | 簽證等手續 | 圖符板+TTS 組句 | 圖卡+鍵盤組句 | 詞彙組句 | 即時對話翻譯 | 分屏對話翻譯 | 家居場景圖卡、雙向短語、朗讀 |
| 廣東話↔Tagalog/印尼語 | 教廣東話，非即時雙向 | — | 有廣東話/Tagalog，譯文多機譯未審 | 未見 | 未見 | 對話冇獨立廣東話 | 三者均支援語音 | 三語對照、雙向、人工核對短語 |
| 易用 | 免費免註冊；查一句要翻 PDF | 跟申請流程 | 點圖發聲，設定需學習 | 需有人設定詞彙 | 學習曲線未實測 | 開 App 即講，需網絡 | 需揀啱語言配對 | 大圖大字少步驟、離線 |
| 雙模式 | — | — | 未見標示 | 圖卡/鍵盤（唔同概念） | 詞彙級別（唔同概念） | 多種模式（唔同概念） | 對話/文字 | 一般（大字大掣）+進階（自訂/設定） |
| 不同人士 | 多母語版；長者/SEN 設計未取得 | 未取得 | 言語障礙兒童成人 | 自閉症/腦癱/失語、高對比 | 唔能夠說話者 | 語音+文字 | 語音+分屏 | 長者僱主、低識字、SEN、大字高對比朗讀 |
| 價格 | 免費 | 按官方規定 | 免費開源 | 訂閱/終身付費（美店） | 一次過付費（美店） | 免費 | 免費 | 免費冇廣告無付費牆 |
| 平台 | 網頁/PDF | 網頁 | Web/Android/iOS/Win | iOS/Android | iOS | Android/iOS/Web | Android/iOS | PWA 全平台瀏覽器 |
| 私隱 | 免註冊；收集細節未取得 | 個人申請資料 | 註冊/IP（政策所列） | 雲端備份可選 | 未取得 | 細節未取得，需網絡 | 細節未取得 | 唔使帳號、只存裝置、唔上傳 |
| 授權 | 再用未取得 | 同左 | GPLv3 + 圖符 CC | 專有 | 專有 | 專有條款 | 專有條款 | MIT，自製圖示 |

## 推論（與事實分開）

1. 空缺喺「香港家居場景 + 三語雙向 + 圖卡」交界：官方手冊權威但查一句唔夠快；AAC 圖卡成熟但主流商業產品冇三語且貴、Cboard 譯文未審；翻譯 App 即時但 Google 對話冇獨立廣東話、依賴網絡雲端，唔適合低識字或唔想出聲嘅場面，亦冇家居預設短語。
2. 雙向對等係差異化：現有資源多係「教家傭講廣東話」或「僱主翻譯指令」，較少畀家傭表達需要、唔舒服、休息、求助、唔同意。
3. 離線 + 唔使帳號係信任賣點；家居溝通涉及私人生活。
4. 唔同官方爭權威：權益資訊連結官方頁，程式只做溝通。
5. 圖像授權係隱藏成本：NC/SA 素材同 MIT 唔相容隨意混用。

## 強項／缺口／定位

強項：香港家居場景短語免組句；三語對照雙向；圖卡+大字+朗讀照顧長者低識字；PWA 離線唔使帳號；冇廣告 MIT 免費；明確唔做糧單考勤監控。

缺口（誠實標示）：短語覆蓋有限，唔及即時翻譯自由表達；緊急醫療法律唔可依賴圖卡；三語朗讀視乎裝置語音；譯文未經母語者全面核實；未經家傭僱主真人試用；官方數字會變，程式唔內嵌易過期數字。

定位一句：**官方手冊同翻譯 App 之間嘅日常溝通橋**——唔教書、唔管理、唔監控，只幫同住一屋嘅人互相講清楚、聽得明、被尊重。

## 缺口排入優化

- 第一批（已做/推出前）：雙向對等短語庫、官方連結頁、圖像授權清單（自製圖示）、離線 PWA 私隱說明、禮貌用字優先。
- 第二批：面對面分屏模式、更多場景包（覆診、接送、節日、維修）、母語者核實流程標示、真人試用回饋（自願匿名唔收集對話）。
- 第三批：學習跟讀模式連結官方手冊、更多母語（按需求評估唔貪多）。

## 未取得匯總
官方刊物再用授權、Avaz／Proloquo2Go 私隱細節與香港售價、Google／Microsoft 翻譯私隱一手條文、Cboard 印尼語支援。日後引用先再核實，唔估。
