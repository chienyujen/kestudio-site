---
title: "Valid Palindrome"
description: "把一個字串轉為小寫後, 將字串內除了英文跟數字以外的字元全部移除…"
pubDate: "2023-10-04T15:42:45Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/valid-palindrome/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Valid Palindrome</h2>

<p>把一個字串轉為小寫後, 將字串內除了英文跟數字以外的字元全部移除, 驗證該字串, 正向與反向的字元排序相同</p>

<h3>解題脈絡</h3>

<p>[第一版]先把字串轉小寫, 並且把非英文與數字排除後, 再來去比對文字順序</p>

<h4>寫法</h4>

```go
func isPalindrome(s string) bool {
	low_str := strings.ToLower(s)
	tempstr := ""
	tempstr2 := ""
	for _, c := range low_str {
		if (c >= '0' && c <= '9') || (c >= 'a' && c <= 'z') {
			tempstr = fmt.Sprintf("%v%v", tempstr, string(c))
		}
		continue
	}
	if len(tempstr) == 0 {
		return true
	}
	for i := len(tempstr) - 1; i >= 0; i-- {
		tempstr2 = fmt.Sprintf("%v%v", tempstr2, string(tempstr[i]))
	}
	if tempstr == tempstr2 {
		return true
	}
	return false
}
```

<p>這版….跑非常久, 佔用記憶體還很多 ＱＱ</p>

<p>只能說我對函數的使用還不夠熟練….還有想法太直覺了</p>
