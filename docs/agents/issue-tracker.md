# 議題追蹤

議題與規格放在 `chienyujen/kestudio-site` 的 GitHub Issues。以下指令使用 GitHub CLI。建立議題前，以 `gh repo view --json nameWithOwner` 核對目標儲存庫。指令也可透過 `--repo chienyujen/kestudio-site` 指定目標。

## 議題操作

| 操作 | 指令 |
| --- | --- |
| 建立議題或發布規格 | `gh issue create --title "標題" --body-file <檔案>` |
| 讀取議題 | `gh issue view <編號> --json number,title,body,labels,comments` |
| 列出議題 | `gh issue list --state open --json number,title,body,labels,comments` |
| 留言 | `gh issue comment <編號> --body-file <檔案>` |
| 加上或移除標籤 | `gh issue edit <編號> --add-label <標籤>` 或 `gh issue edit <編號> --remove-label <標籤>` |
| 關閉議題 | 先留言說明結果，再執行 `gh issue close <編號>` |

## 子議題與依賴關係

- 用 `gh issue create --parent <父議題編號>` 建立子議題，或用 `gh issue edit <父議題編號> --add-sub-issue <子議題編號>` 連結現有議題。
- 用 `gh issue edit <議題編號> --add-blocked-by <前置議題編號>` 設定 GitHub 原生依賴關係。以 `gh issue view <議題編號> --json blockedBy` 查閱前置議題，所有前置議題關閉後即可開始。
- 若目前的 GitHub CLI 缺少這些選項，可透過 `gh api` 呼叫相同的 GitHub 功能。若儲存庫無法使用原生功能，在議題開頭記錄 `Part of #<編號>` 或 `Blocked by: #<編號>`。

## Wayfinder

- 以標記 `wayfinder:map` 的議題記錄筆記、已做的決策及待釐清事項。將工作項目連結為子議題，並以 `wayfinder:<type>` 標記類別。
- 依地圖順序挑選第一個未指派且沒有未結前置議題的工作項目，以 `gh issue edit <編號> --add-assignee @me` 認領。
- 完成後，在工作項目留言記錄結果並關閉議題，再把摘要與連結加入地圖的決策紀錄。

**PRs as a request surface: no.**
