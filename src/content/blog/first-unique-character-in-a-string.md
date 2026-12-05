---
title: "First Unique Character in a String"
description: "找到一個字串中, 第一個出現的唯一字母, 並且回傳他的位…"
pubDate: "2023-10-03T17:16:15Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/first-unique-character-in-a-string/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>First Unique Character in a String</h2>

<p>找到一個字串中, 第一個出現的唯一字母, 並且回傳他的位置, 字串限制都是小寫英文字母</p>

<h3>解題脈絡</h3>

<p>用一個map紀錄每個字母出現次數, 之後在查找一次, 回傳第一個只有出現一次的字母</p>

<h4>寫法</h4>

<p>1.自己想的解法, 跑的時間比較久呢ＱＱ</p>

```go
func firstUniqChar(s string) int {
	if len(s) == 1 {
		return 0
	}

	data := map[rune]int{}
	res := -1

	for _, str := range s {
		if _, ok := data[str]; ok {
			data[str]++
			continue
		}
		data[str] = 1
	}

	for v, str := range s {
		if data[str] == 1 {
			res = v
			break
		}
	}

	return res
}
```
