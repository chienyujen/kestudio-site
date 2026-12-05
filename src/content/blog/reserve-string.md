---
title: "Reserve string"
description: "把一組字串反轉過來, 只能用 O(1) 的空間複雜度去…"
pubDate: "2023-09-30T15:45:03Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/reserve-string/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Reserve string</h2>

<p>把一組字串反轉過來, 只能用 O(1) 的空間複雜度去解決</p>

<h3>解題脈絡</h3>

<p>用Loop 方式, 把取得的字元存起來, 再把頭尾交換即可</p>

<h4>寫法</h4>

```go
func reverseString(s []byte)  {
    n := len(s) - 1
	for i := 0; i < len(s)/2; i++ {
		temp := s[i]
		s[i] = s[n-i]
		s[n-i] = temp
	}
}
```

<p>給自己紀錄, 下次碰到就知道反轉怎樣會比較好<br>然後…之後要學習, 資源消耗低的寫法, 加油</p>
