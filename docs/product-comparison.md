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

## v1.1 更新比較（2026-12-20 查閱）

本節新增比較 6 個未比過嘅產品／資源：iTranslate、Naver Papago、SayHi Translate（已停運）、HelperChoice、Enrich HK／Mission for Migrant Workers（NGO 資源）、TD Snap（另附 LetMeTalk 簡述）。方法同前：事實與推論分開，未取得／未核實標明，唔估價錢功能；商店價格註明地區，唔當香港售價。舊結論保留，唔刪除。

### 事實（附來源）

#### 8. iTranslate（商業翻譯 App）
- 功能：文字翻譯 100+ 語言、250+ 預設短語 Phrasebook、字典、收藏／歷史；PRO 包括自訂短語集、離線、Voice-to-Voice 對話、鏡頭／AR 翻譯。
- 三語覆蓋：有 Filipino、Indonesian、Chinese (Traditional)，**未列 Cantonese 為獨立語言**。
- 面對面分屏：二手評測稱 Voice 模式分兩部分、兩人各撳自己語言咪；官方商店頁未述分屏／反向顯示，**180° 反向顯示未核實**。
- 價格：免費下載；PRO 訂閱（非香港商店頁：週 US$9.99、月 US$12.99–13.99、年 US$79.99–99.99）；對話同離線屬付費牆後。
- 平台：iPhone／iPad／Mac／Apple Vision（Android 未在此頁核實）。私隱：私隱標籤列 Usage Data 跨 App 追蹤、Contact Info／User Content 連結身份。授權：專有。
- 來源：https://apps.apple.com/mv/app/itranslate-translator/id288113403

#### 9. Naver Papago（免費翻譯 App）
- 功能：文字、圖片、語音、1:1 對話翻譯、手寫、網站、文件、字典、深色模式。
- 三語覆蓋：14 種語言包括 Indonesian、Chinese (Simplified/Traditional)；**冇 Tagalog／Filipino，冇獨立廣東話**。
- 面對面分屏：官方稱 1:1 對話雙方同時講自己語言；二手來源稱上下分屏各有咪掣，反向顯示說法不一，**未核實**。離線官方只稱文字翻譯，離線語音未核實。
- 價格：免費，商店頁列 Contains Advertising。平台：iOS／iPad／Mac／網頁。私隱：Identifiers 追蹤、內容連結身份；印尼語語音用 iOS 辨識傳送 Apple。授權：專有。
- 來源：https://apps.apple.com/id/app/naver-papago-ai-translator/id1147874819

#### 10. SayHi Translate（已停運，僅作教訓）
- 原 Amazon 旗下免費語音對話翻譯，舊描述列 Cantonese (Traditional)、Filipino、Indonesian 三者齊全、無廣告、支援 TalkBack；需網絡。
- 多個二手來源一致指原版 2024 年 8 月停運下架、已安裝副本亦停運作；現商店同名 App 為另一開發者。Amazon 官方停運聲明未取得。
- 教訓：三語齊全免費對話翻譯曾存在，但雲端依賴令服務一停成個 App 失效——離線／本機優先係抗停運設計。v1.1 起唔再列作現行對手。
- 來源：https://www.appbrain.com/app/sayhi-translate/com.sayhi.android.sayhitranslate ；https://livetranslation.org/blog/sayhi-translate-app/

#### 11. HelperChoice（家傭招聘平台，唔係日常溝通工具）
- 功能：搜尋家傭檔案、聊天、約面試、簽證／續約、調解、培訓配搭。定位招聘配對，唔提供同住日常溝通圖卡。
- 價格：家傭免費不收介紹費（官方宣稱）；僱主月費，官方香港優惠頁 Starter HK$550／月、Hire HK$390／月、All included HK$990／月，首月六折；個別計劃有一年承諾，查閱後可能變。
- 易用／雙模式／不同人士：需註冊建招聘廣告先聯絡；未見雙模式或長者／SEN／低識字專門設計（未取得）。平台網站為主，官方 App 未核實。私隱：檔案相片聊天上載平台，政策細節未取得。授權：專有，官方稱香港持牌職業介紹所。
- 來源：https://hk.helperchoice.com/en/subscription-packages-discount/

#### 12. Enrich HK／Mission for Migrant Workers（NGO 資源）
- Enrich HK：週末假期以 English、Tagalog、Bahasa Indonesia 辦財務教育工作坊、保密一對一財務輔導；宣稱獨立於金融機構唔賣產品。課程收費未取得。係轉介／學習資源，唔係即時溝通工具。
- Mission for Migrant Workers：勞工就業援助、陪同法庭／審裁處、危機支援、星期日外展、Bethune House 庇護、轉介法律／醫療／輔導。官方頁未列服務語言，二手目錄列 English／Tagalog／Bahasa，**待官方核實**；收費未取得。
- 私隱／授權：Enrich 宣稱輔導保密；數據細節同教材再用授權未取得，只可連結唔可複製。
- 來源：https://www.enrichhk.org/about-enrich ；https://www.migrants.net/who-we-are-1

#### 13. TD Snap（商業 AAC，Tobii Dynavox）
- 功能：多套頁面集（Core First、Motor Plan、Express、Text、Scanning、Aphasia、PODD、Gateway）、75,000+ PCS 圖符、搜尋、視覺支援、**QuickFires 預設快速短語**、自訂按鈕；觸控／眼控／開關掣。
- 三語覆蓋：介面含 Filipino、Traditional Chinese，Express 有 Tagalog；**未列 Indonesian、未列廣東話**。組句靠詞彙，唔係三語對照翻譯。
- 價格：免費下載 1 個月試用，其後發聲月費（商店頁 Speaking Upgrade US$9.99／月起，非香港售價）。平台 iPad（提及 Windows）。私隱：標籤連結身份、雲端備份同步。授權：專有，PCS 授權未取得。
- 來源：https://apps.apple.com/iq/app/td-snap/id1072799231?platform=iphone

#### 附：LetMeTalk（免費 AAC，簡述）
圖片排組句條朗讀、9,000+ ARASAAC 圖、可加相片、離線、捐款支持；語言有 Chinese，未列 Tagalog／Bahasa，廣東話現況未核實。Android 2021 已下架、iOS 多年未更新（二手）。組句條模式值得借鑑，維護狀態同 ARASAAC 授權唔適合直接採用。
來源：https://www.appbrain.com/app/letmetalk-free-aac-talker/de.appnotize.letmetalk

### 逐項比較（新增）

| 項目 | iTranslate | Papago | SayHi（停運） | HelperChoice | Enrich／MFMW | TD Snap | 本程式 v1.1 |
|---|---|---|---|---|---|---|---|
| 功能 | 文字／語音對話／短語集 | 文字／語音／1:1 對話 | 語音對話 | 招聘配對聊天簽證 | 工作坊輔導危機庇護 | AAC 組句 QuickFires | 家居圖卡雙向短語朗讀分屏組句 |
| 廣東話↔Tagalog／印尼語 | 有菲印，冇獨立廣東話 | 有印，冇菲冇廣東話 | 曾齊全（停運） | — | 菲印服務，唔教廣東話對話 | 有菲，冇印冇廣東話 | 三語對照雙向 |
| 面對面分屏 | 二手稱分兩部分，反向未核實 | 1:1 對話，反向未核實 | 雙人對話（停運） | — | — | — | 上下分屏、對面 180° 反向、兩邊朗讀 |
| 組句／快速回應 | 短語集 | — | — | — | — | 組句＋QuickFires | 組句條＋10 句快速回應 |
| 易用 | 對話離線要付費 | 免費語言少 | 曾免費 | 註冊訂閱 | 報名親身 | 專業設定 | 大圖大字少步驟離線 |
| 雙模式 | 免費／PRO 付費分級 | — | — | — | — | 按能力頁面集 | 一般＋進階 |
| 不同人士 | 長者 SEN 未取得 | 深色模式 | TalkBack | 未見 | 母語照顧低英語 | 自閉腦癱失語眼控 | 長者低識字 SEN 大字高對比 |
| 價格 | PRO 訂閱（美金非港價） | 免費有廣告 | 曾免費無廣告 | 僱主 HK$390–990／月 | 未取得 | US$9.99／月起（非港價） | 免費冇廣告無付費牆 |
| 平台 | iOS Mac Vision | iOS Mac 網頁 | 已下架 | 網站 | 實體＋網頁 | iPad | PWA 全平台 |
| 私隱 | 追蹤連結身份 | 追蹤、語音傳 Apple | 雲端停運失效 | 檔案聊天上載 | 保密宣稱細節未取得 | 雲端備份連結身份 | 唔使帳號只存裝置唔上傳 |
| 授權 | 專有 | 專有 | 專有停運 | 專有 | 教材再用未取得 | 專有 PCS 未取得 | MIT 自製圖示 |

### 推論（與事實分開）
1. 三語齊全＋廣東話獨立＋免費離線，市面仍冇第二個：iTranslate 冇獨立廣東話且對話離線付費；Papago 冇 Tagalog 冇廣東話；唯一齊全嘅 SayHi 已停運。定位空缺成立。
2. 面對面分屏係翻譯 App 標準配備，但反向顯示未必齊；本程式 v1.1 直接做啱對面反向、各自語言向自己，可比部分商業 App 更正確。
3. 快速回應同組句條係 AAC 成熟模式，借鑑模式唔借素材：自製圖示＋已核對三語模板，避開 ARASAAC／PCS 授權衝突。
4. 招聘平台同 NGO 係生態唔係競品：HelperChoice 搵人、Enrich／MFMW 權益財務危機、本程式同住溝通。只連結轉介，唔擴張招聘／糧單／考勤。
5. 付費牆同追蹤係商業翻譯／AAC 常態；「免費冇廣告、唔使帳號、只存裝置」差異化更清晰。

### 強項／缺口變化（v1.1）
- 強項不變且加強：香港家居三語雙向圖卡獨有交界；離線唔使帳號冇廣告 MIT，喺付費牆／廣告／追蹤／停運風險襯托下更突出。
- v1.1 補咗：面對面分屏（對面反向）、快速回應區、四大場景包（覆診／接送／節日／維修，96 張卡）、組句條（有限張數、順序朗讀、儲存組合）、慢速跟讀＋官方手冊連結、錯譯回報只存裝置＋待核標示。
- 仍缺：即時語音翻譯、更多母語、NGO 資源深化、眼控開關等進階輸入、母語全面核實。
- 定位不變：官方手冊同翻譯 App 之間嘅日常溝通橋——唔教書、唔管理、唔監控、唔招聘。

### 排下一批同原因
- 即時語音翻譯／AI Key：廣東話辨識質素、私隱上傳、費用、停運風險未解決；等本機／免費可靠方案先評估。
- 更多母語（泰語、尼泊爾語等）：先做三語深度同真人試用，唔攤薄核實資源。
- NGO／官方資源深化：只連結轉介，聯絡資料逐項官方核實先刊登，唔複製教材（授權未取得）。
- 眼控／開關掣：TD Snap 專業領域，先守大字大掣朗讀，按真人回饋再定。
- 招聘、糧單、考勤、監控：永遠唔做。

### 未取得匯總（v1.1 新增）
iTranslate 分屏反向官方說明、香港訂閱價；Papago 離線語音、反向顯示；SayHi 官方停運聲明；HelperChoice 私隱細節、官方 App；Enrich 課程收費；MFMW 官方服務語言收費；TD Snap 香港售價、PCS 授權；LetMeTalk 維護狀態。日後引用先再核實，唔估。

## v1.3 更新比較（2026-12-26 查閱）

新查 Whisperr（家傭雙向即時語音翻譯：廣東話 iPhone／iPad／Android／Web、Tagalog、Indonesian，免費試用，官網明示唔係認證傳譯、合約醫療緊急唔好只靠即時翻譯）、
PlainSpeak AAC（打字發聲、收藏短語、最近句子再講、Show it big 全屏大字、離線冇帳戶冇廣告）、
Touch Voice（免費瀏覽器 AAC：收藏＋最近、離線副本、四級溝通程度）、
East Asia Translator（US$8.99 離線短語冊，105 句九語言包括廣東話／Tagalog／Indonesian，冇嗰句就明講唔估譯文）。
來源：https://whisperr.co/use-cases/domestic-helper-translator/ 、https://apppage.net/preview/com.wihoho.plainspeak 、
https://touchvoiceacc.freedev.app/ 、https://capiteuniverse.com/products/east-asia-translator-app

| 項目 | Whisperr | PlainSpeak／Touch Voice | East Asia Translator | 本程式 v1.3 |
|---|---|---|---|---|
| 自由表達 | 即時語音翻譯（要網絡／服務） | 打字發聲＋大字顯示 | 固定短語冊，冇就明講 | 打字俾對方睇（今批）：大字全屏＋朗讀，唔翻譯唔扮譯 |
| 三語 | 廣東話（部分平台）／菲／印 | 英文為主／中英等 | 廣東話／菲／印等九語 | 廣東話／菲／印對照＋Jyutping |
| 易用／雙模式 | 開 App 講 | AAC 板面分級 | 搜尋短語卡 | 一般大字＋進階；打字區兩模式都用到 |
| 不同人士 | 未見長者 SEN 專門設計 | AAC 專科：大字、收藏、最近 | 通用 | 長者低識字大字高對比朗讀、雙向對等 |
| 價格／私隱 | 免費試用，雲端即時翻譯 | 免費、離線、冇帳戶（PlainSpeak） | US$8.99、離線唔上傳 | 免費冇廣告 MIT、全本機，打字句唔入匯出檔 |
| 平台 | iOS／Android／Web／桌面 | 手機／瀏覽器 | ZIP 下載 | GitHub Pages PWA（只上 GitHub，唔放 Cloudflare） |

結論：缺口唔係再加即時翻譯（雲端、費用、譯錯風險、停運風險，Whisperr 自己都明示合約醫療緊急唔好只靠佢），
係圖卡以外嘅自由表達。借 AAC「打字→大字顯示／發聲＋最近短語」模式做本機版，誠實標示唔翻譯。
定位不變：官方手冊同翻譯 App 之間嘅日常溝通橋。建議平台維持 GitHub 倉庫／Pages。
下一批可評估：打字句存做自訂圖卡一掣轉換（要用戶自己補譯文，唔自動譯）；更多母語仍按真人需求。
