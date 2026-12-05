---
title: "Reserve int"
description: "把一串數字反轉過來, 但是如果反轉後數字大於…"
pubDate: "2023-10-02T12:00:00Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/reserve-int/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Reserve int</h2>

<p>把一串數字反轉過來, 但是如果反轉後數字大於小於 [-2<sup>31</sup>, 2<sup>31</sup> – 1]這個範圍, 則回傳0</p>

<h3>解題脈絡</h3>

<p>把數字轉換為 []byte , 接下來用反轉string 的方式進行, 回傳時判斷數字是否超出限制範圍</p>

<h4>寫法</h4>

```go
func reverse(x int) int {
	nega := false
	if x < 0 {
		nega = true
		x = x * -1
	}
	str := strconv.Itoa(x)
	bytes := []byte(str)
	i := 0
	j := len(str) - 1
	for i < j {
		bytes[i], bytes[j] = bytes[j], bytes[i]
		i++
		j--
	}
	str = string(bytes)
	if nega {
		str = fmt.Sprintf("-%s", str)
	}
	res, _ := strconv.Atoi(str)
	if res > (1<<31) || res < -(1<<31) {
		return 0
	}
	return res
}
```

<p>解法千變萬化, 我的太複雜了, 可以再想想除了這種解法, 還有什麼方式</p>
