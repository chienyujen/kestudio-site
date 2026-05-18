---
title: "Laravel 發生 Cors 兩步驟馬上排除"
description: "用 Laravel 開發前後端分離架構時，發生 Cors 的問題該怎麼辦，兩步驟馬上排除問題。"
pubDate: "2024-05-30"
author: "老安"
category: "程式設計"
heroImage: "/images/keyboard.jpg"
---

使用 Laravel 11.* 版本開發，不同網域的前後端時[例如：後端(api.demo.com)，前端(demo.com)]
碰到 CORS 可以用以下的步驟排除

## Laravel 設定

使用 php artisan 指令，執行

```bash
php artisan config:publish cors
```

上面這段指令是在專案的 config 資料夾內新增一個 cors.php 檔案，cors.php 的內部設定說明在下方

cors.php 設定方式如下

```php
'paths' => ['api/*（開放給外面呼叫的路由）', 'sanctum/csrf-cookie'],

'allowed_methods' => ['*'],

'allowed_origins' => ['http://demo.com（前端網域）'],

'allowed_origins_patterns' => [],

'allowed_headers' => ['*'],

'exposed_headers' => [],

'max_age' => 0,

'supports_credentials' => false,
```

## 前端設定

前端打 API 的時候，需要在 header 帶上 `Origin`，指向前端網域：

```javascript
fetch('https://api.demo.com/api/data', {
  headers: {
    'Origin': 'http://demo.com',
  }
})
```

完成以上兩個步驟後，CORS 的問題應該就會解決了！
