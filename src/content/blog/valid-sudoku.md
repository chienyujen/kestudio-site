---
title: "Valid sudoku"
description: "這一題是要驗證數獨的題目, 是否有符合規則(不代表這個題目…"
pubDate: "2023-09-29T15:28:30Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/valid-sudoku/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Valid sudoku</h2>

<p>這一題是要驗證數獨的題目, 是否有符合規則(不代表這個題目解的出來)<br>所以要驗證數獨的每一行, 列, 3×3小格子是否有重複的數字出現</p>

<h3>解題脈絡</h3>

<p>因為是要驗證行, 列, 獨立的3×3小格子, 所以分別把取得的數字, 放入對應的陣列中<br>只要陣列內的數字沒有重複, 代表符合規則</p>

<h4>寫法</h4>

```go
func isValidSudoku(board [][]byte) bool {
    var row, col, subBox [9][9]bool
	for seq1, rowData := range board {
		for seq2, colData := range rowData {
			if colData == '.' {
				continue
			}
			num := int(colData) - 49
			k := seq1/3*3 + seq2/3
			if row[seq1][num] || col[seq2][num] || subBox[k][num] {
				return false
			}

			row[seq1][num], col[seq2][num], subBox[k][num] = true, true, true
		}
	}
	return true
}
```

<p>以上是給自己做個紀錄</p>
