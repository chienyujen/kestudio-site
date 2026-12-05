---
title: "Longest Common Prefix"
description: "比對陣列內每個字串是否有重複字元…"
pubDate: "2023-10-09T07:52:53Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/longest-common-prefix/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Longest Common Prefix</h2>

<p>要求比對字串陣列中, 每一個字串中有重複的部分, 並且把重複的部分回傳出去</p>

<h3>解題脈絡</h3>

<p>就把每個字有重複的地方存下來, 然後再去比對下一個字</p>

<h4>寫法</h4>

```go
func longestCommonPrefix(strs []string) string {
	if len(strs) == 1 {
		return strs[0]
	}
	temp := ""
	for i := 1; i < len(strs); i++ {
		hay := strs[0]
		if temp != "" {
			hay = temp
			temp = ""
		}

		for k := 0; k < len(hay); k++ {
			if k >= len(strs[i]) {
				continue
			}
			if hay[k] != strs[i][k] {
				break
			}
			temp = fmt.Sprintf("%v%v", temp, string(hay[k]))
		}

		if temp == "" {
			return ""
		}

	}
	return temp
}
```

<h4>心得</h4>

<p>自己的解法, 把太多要比對的東西放在記憶體中, 不僅跑得比較慢, 消耗的資源也較多, 看了較佳的解法後, 發現我的思路還是會要把整個陣列跑完為起點, 但是只要第二個字元比對不到, 其實就可以回傳了, 果然還是要多想想…</p>
