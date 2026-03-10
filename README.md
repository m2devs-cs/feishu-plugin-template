# feishu-plugin-template

這是一個基礎模板，用於建立新的飛書多維表格插件。

## 使用方式
- 複製整個資料夾 `feishu-plugin-template`，改名為你的插件名稱
- 在 `src/App.tsx` 填入你的 UI 與互動邏輯
- 在 `api/` 放置與外部服務互動的 API 封裝（如需）

## 目錄結構
- index.html：入口 HTML
- src/：React 入口與 UI
- api/：API 封裝（模板預留）

## 注意
- `node_modules/` 與 `dist/` 已在 `.gitignore` 排除，不應提交到版本庫
