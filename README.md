<p align="center">
  <a href="https://ianyin0630.github.io/SoSmooth-AI-Input/"><img src="docs/assets/readme/banner.png" width="860" alt="手起鍵落，順暢忘我。Windows 注音輸入法，AI 看完整句話，再決定用哪個字。"></a>
</p>

<h1 align="center">手順AI輸入法</h1>

<p align="center">SoSmooth AI Input｜會看整句選字的 Windows 注音輸入法</p>

<p align="center">
  <b><a href="https://github.com/IanYin0630/SoSmooth-AI-Input/releases/latest/download/SoSmooth-AI-Input-Setup.exe">⬇ 下載 Windows 版</a></b>
  &nbsp;｜&nbsp; <a href="https://ianyin0630.github.io/SoSmooth-AI-Input/">官方網站</a>
  &nbsp;｜&nbsp; <a href="https://ianyin0630.github.io/SoSmooth-AI-Input/guide.html">使用說明</a>
  &nbsp;｜&nbsp; <a href="https://github.com/IanYin0630/SoSmooth-AI-Input/releases">所有版本</a>
  &nbsp;｜&nbsp; <a href="https://docs.google.com/forms/d/e/1FAIpQLSfWqCxlwtDG8cqbPFMVktrtxLTHRPk9UqMW5iT7eMteERsLZA/viewform">意見回饋</a>
</p>

<p align="center">Windows 10／11（64 位元）・目前版本免費，個人和公司都可以用・不連網</p>

---

打注音最花時間的，常常不是打字，而是回頭改同音字。手順AI輸入法把一個小型 AI 模型裝在你的電腦裡，讀完整句話再選字，打到後面還會回頭修正前面：打「ㄊㄚ ㄕˋ ㄨㄛˇ ㄇㄟˋ ㄇㄟ˙」，打到「妹妹」時，前面的「他」會自動改成「她」。

## 介紹影片

[![兩分鐘看完它怎麼選字](docs/assets/promo-poster.jpg)](https://www.youtube.com/watch?v=OU3pGyhzmVQ)

點圖片到 YouTube 播放，約兩分鐘。

## 功能

### 同一個音，看整句決定

「程式」和「城市」注音一模一樣。前後文不同，選出來的字就不同。

<img src="docs/assets/readme/same-sound.png" width="700" alt="程式設計師住在城市裡">

### 相近的音打錯了，照樣選對

ㄓㄗ、ㄔㄘ、ㄕㄙ、ㄣㄥ 這些容易混淆的音打錯了，AI 會從整句話猜回來。可以整個關掉，或只留你常混淆的幾組。

<img src="docs/assets/readme/similar-sound.png" width="498" alt="星期三一起吃飯，「星」的注音打成ㄒㄧㄣ">

### 中文、英文、數字混著打

打到英文不用切換輸入法，「10分鐘」、「2024年」、「10:30」也可以直接打。判斷錯了按 <kbd>↑</kbd> 換過來；英文換過一次，下次就記得。

<img src="docs/assets/readme/mixed.png" width="587" alt="明天 meeting 的 PDF 寄給我">

### 選過一次，下次記得

朋友的名字沒選對，按 <kbd>↓</kbd> 選一次。之後再打同樣的音，會優先用你選過的字。

<img src="docs/assets/readme/learn.png" width="498" alt="明天約美鈴吃飯">

### 不連網

選字的 AI 在你的電腦裡執行，打的字不會送到任何地方。沒有網路也能用，不需要顯示卡。選字紀錄也只存在你自己的電腦上，可以用記事本打開或修改。

## 下載與安裝

| 項目 | 需求 |
|---|---|
| 作業系統 | Windows 10 或 11，64 位元 |
| 硬碟空間 | 安裝後約占 1 GB |
| 網路 | 只有下載時需要 |
| 顯示卡 | 不需要 |

1. 下載 **[SoSmooth-AI-Input-Setup.exe](https://github.com/IanYin0630/SoSmooth-AI-Input/releases/latest/download/SoSmooth-AI-Input-Setup.exe)**。
2. 執行安裝程式，照畫面按「下一步」。
3. 按 <kbd>Windows</kbd> + <kbd>空白鍵</kbd>，選「手順AI輸入法」。清單裡沒有的話，登出再登入一次。

<details>
<summary><b>Windows 跳出「已保護您的電腦」怎麼辦？</b></summary>

<br>

這個程式還沒有購買數位簽章，所以 Windows 認不出作者，會先擋下來問你。請先確認檔案是從這裡或[官方網站](https://ianyin0630.github.io/SoSmooth-AI-Input/)下載的，再照下面的步驟做。

| 1. 按「其他資訊」 | 2. 按「仍要執行」 |
|---|---|
| <img src="docs/assets/guide-smartscreen-1.png" width="360" alt="藍色警告畫面，按「其他資訊」"> | <img src="docs/assets/guide-smartscreen-2.png" width="360" alt="按「仍要執行」"> |

如果是「智慧型應用程式控制」擋下來，它沒有「仍要執行」可以按。不建議為了安裝而關掉它，請等有數位簽章的版本。其他情況請看[完整說明](https://ianyin0630.github.io/SoSmooth-AI-Input/guide.html#warning)。

</details>

<details>
<summary><b>想確認檔案沒有被改過</b></summary>

<br>

在 PowerShell 執行：

```powershell
Get-FileHash .\SoSmooth-AI-Input-Setup.exe
```

算出來的結果，要和[該版本發行頁](https://github.com/IanYin0630/SoSmooth-AI-Input/releases/latest)上的 SHA-256 一樣。

</details>

## 怎麼用

用標準注音鍵盤打字，AI 會隨著整句的意思改字，打完按 <kbd>Enter</kbd> 送出。一聲的字要按 <kbd>空白鍵</kbd>。

| 按鍵 | 功能 |
|---|---|
| <kbd>Shift</kbd> | 按一下，切換輸入模式 |
| <kbd>←</kbd> <kbd>→</kbd> | 移到要修改的字 |
| <kbd>↓</kbd> | 打開選字清單，用數字鍵選 |
| <kbd>↑</kbd> | 把前一個詞在中文和英文、數字之間切換 |
| <kbd>Ctrl</kbd> + <kbd>,</kbd> <kbd>.</kbd> <kbd>'</kbd> <kbd>;</kbd> | 打「，。、；」，組字不會中斷 |
| <kbd>`</kbd> | 打開符號表，<kbd>Tab</kbd> 換類別 |
| 在工作列的輸入法圖示按右鍵 | 改輸入模式、AI 選字、相似音、全形或半形 |

### 三種輸入模式

| 模式 | 適合 |
|---|---|
| **中英混打** | 平常用這個就好，中文、英文、數字直接接著打 |
| **純注音** | 只打中文，字母鍵一律當成注音。要先在右鍵選單的「輸入模式」勾選 |
| **英文** | 和一般英文鍵盤一樣 |

標點、符號和其他設定，請看[完整使用說明](https://ianyin0630.github.io/SoSmooth-AI-Input/guide.html)。

## 常見問題

<details>
<summary><b>會不會讓電腦變慢？</b></summary>
<br>
AI 只在你打字的時候計算，一句大約幾十毫秒。沒在打字時幾乎不使用處理器。
</details>

<details>
<summary><b>選字突然變笨了</b></summary>
<br>
AI 可能沒有啟動，重新開機通常就會恢復。
</details>

<details>
<summary><b>怎麼更新或移除？</b></summary>
<br>
更新：下載新版直接執行，不用先移除舊版，設定和選字紀錄都會保留。<br>
移除：到 Windows 的「設定 → 應用程式」找到「手順AI輸入法」，按「解除安裝」。
</details>

<details>
<summary><b>電腦上已經有 PIME，可以一起用嗎？</b></summary>
<br>
不行。PIME 是另一套輸入法平台，和本程式不能同時存在。安裝程式會先問你要不要移除它。
</details>

<details>
<summary><b>要付費嗎？</b></summary>
<br>
目前的版本免費，個人和公司都可以用。以後推出的新版本或新功能可能會收費，你已經安裝的免費版本仍然可以繼續用。
</details>

<details>
<summary><b>Mac 或手機可以用嗎？</b></summary>
<br>
目前只有 Windows 版。
</details>

## 意見回饋

遇到問題、選錯字，或有想要的功能，歡迎[填寫回饋表單](https://docs.google.com/forms/d/e/1FAIpQLSfWqCxlwtDG8cqbPFMVktrtxLTHRPk9UqMW5iT7eMteERsLZA/viewform)，或寄信到 sosmooth.ai.input@gmail.com。

## 特別感謝

- 中山附醫人工智慧中心的玉綺，提供圖示想法
- 中興大學電機研究所的老王，提供圖示想法
- 美術顧問 鄞先生

## 授權

手順AI輸入法是免費軟體，不是開放原始碼軟體，著作權所有。使用前請閱讀[使用條款](https://ianyin0630.github.io/SoSmooth-AI-Input/legal.html#terms)和[隱私權政策](https://ianyin0630.github.io/SoSmooth-AI-Input/legal.html#privacy)。使用的第三方元件及其授權，列在安裝後附的「授權說明」。

© 2026 老鄞
