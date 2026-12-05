---
title: "Delete Node in a Linked List"
description: "要求刪除節點List中的一個節點"
pubDate: "2023-10-10T16:12:19Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/delete-node-in-a-linked-list/"
additionalCategories: ["Leetcode"]
heroImage: "/images/wordpress/2023/10/Leetcode_go.png"
heroImageAlt: "Leetcode"
---

<figure><img src="/images/wordpress/2023/10/leetcode_img.png" alt="leetcode" loading="lazy" decoding="async" width="1366" height="768"></figure>
<hr>

<h2>Delete Node in a Linked List</h2>

<p>要求刪除節點List中的一個節點</p>

<h3>解題脈絡</h3>

<p>因為看不太懂題目的講解, 跑去搜尋一下別人的解法, 看到解法之後才明白, 要把一串聯結數字中, 某一個特定節點移除</p>

<h4>寫法</h4>

```go
func deleteNode(node *ListNode) {
	node.Val = node.Next.Val
	node.Next = node.Next.Next
}
```

<h4>心得</h4>

<p>自己的解法, 就是把要替換的節點換成下一個節點, 然後下一個節點, 接到一個空struct, 寫了這些題目, 想法真的很重要啊…</p>
