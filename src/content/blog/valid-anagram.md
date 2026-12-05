---
title: "Valid anagram"
description: "給你兩個字串, a字串是字謎, 要確認a字串的字母能夠完成…"
pubDate: "2023-10-04T14:53:05Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/valid-anagram/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Valid anagram</h2>

<p>給你兩個字串, a字串是字謎, 要確認a字串的字母能夠完成b字串</p>

<h3>解題脈絡</h3>

<p>因為例子寫得像是, b字串內的各字母數量, 會跟a字串一樣, 所以就是把兩個字串的各字母數量加總比對就好</p>

<h4>寫法</h4>

```go
func isAnagram(s string, t string) bool {
    input1 := [26]int{}
	input2 := [26]int{}
	for _, c := range s {
		input1[c-'a']++
	}
	for _, c := range t {
		input2[c-'a']++
	}

	for v, c := range input1 {
		if input2[v] != c {
			return false
		}
	}
	return true
}
```

<p>很難得, 第一次覺得怎麼會這樣簡單, 下次再看看有沒有其他解</p>
