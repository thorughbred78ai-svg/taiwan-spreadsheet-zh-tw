# NOTICE

## 來源 / Source

- Upstream project: `HeyPuter/everything`
- Upstream path: `src/spreadsheet`
- Source commit used for this standalone repository:
  `5526cc67be54176c3064333eeae69bf76f17f45b`
- Traditional Chinese fork branch:
  https://github.com/thorughbred78ai-svg/everything/tree/zh-tw-spreadsheet
- Upstream issue:
  https://github.com/HeyPuter/everything/issues/300

## 授權 / License

The spreadsheet source is distributed under the GNU Affero General Public
License version 3 only (**AGPL-3.0-only**). The original `LICENSE` file and
existing copyright notices are preserved. This repository is not MIT-licensed.

本試算表原始碼以 GNU Affero General Public License 第 3 版（僅該版，
**AGPL-3.0-only**）發布；原始 `LICENSE` 與既有著作權聲明均予保留。
本 repo 不是 MIT 授權專案。

## 非官方聲明 / Unofficial status

This is an unofficial Traditional Chinese (Taiwan) edition. It is not
affiliated with or endorsed by Puter Technologies Inc. HHHuang maintains the
zh-TW translation and Taiwan localization changes and is not presented as the
original author of the upstream spreadsheet.

本專案為非官方台灣繁體中文版，與 Puter Technologies Inc. 無隸屬關係，
亦未獲其背書。HHHuang 維護 zh-TW 翻譯與台灣在地化調整，並非上游
spreadsheet 的原作者。

## 修改範圍 / Modification scope

- Traditional Chinese (Taiwan) semantic translation of the spreadsheet UI
  catalogs (224 catalogs / 9,382 keys at the source commit).
- Taiwan locale formatting, New Taiwan dollar (TWD/NT$) handling, and
  localized default chart/axis titles.
- Standalone-repository metadata, this notice, security policy, ignore rules,
  and Dependabot configuration.

No upstream service, account, or private data is included.

## 混合授權說明 / Mixed-license note

The spreadsheet application in this repository is AGPL-3.0-only. The sole
exception is `dev/puter-localhost.mjs`, a small Vite dev-server helper copied
from the upstream repository root (`dev/puter-localhost.mjs`) so this
standalone repository can build and run. That helper remains under the MIT
License; its license text is preserved in
`LICENSES/MIT-Puter-Technologies-Inc.txt`.

本 repo 的 spreadsheet 應用程式為 AGPL-3.0-only。唯一例外是
`dev/puter-localhost.mjs`：它是為使獨立 repo 能建置與執行，而自上游 repo
根目錄複製的小型 Vite 開發伺服器輔助程式，仍採 MIT License，授權全文保留於
`LICENSES/MIT-Puter-Technologies-Inc.txt`。

## 隱私與部署狀態 / Privacy and deployment status

本版不載入分析腳本；未登入的本機編輯與草稿留在瀏覽器，登入後雲端、
協作、AI 與 email 功能會將相關資料送往 Puter。GitHub Pages 尚未部署，
預定網址 `https://thorughbred78ai-svg.github.io/taiwan-spreadsheet-zh-tw/` 目前不是已上線服務。建置時會把根目錄 `LICENSE`、
本檔與 `LICENSES/` 複製進 `dist/` 隨站提供；原始碼見 https://github.com/thorughbred78ai-svg/taiwan-spreadsheet-zh-tw。

No analytics script is loaded. Local editing stays in the browser; signed-in
cloud, collaboration, AI, and email features send data to Puter. GitHub Pages
is not deployed yet. Builds copy `LICENSE`, this notice, and `LICENSES/` into
`dist/` from the repository root.
