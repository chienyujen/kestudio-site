---
title: "Laravel 11 CORS 怎麼設定？從指定來源到驗證預檢請求"
description: "用 Laravel 11.57.2 重現無 Cookie 的跨來源 JSON POST，說明如何設定允許的來源、驗證 OPTIONS 預檢，並區分 Sanctum Cookie 的設定。"
pubDate: "2024-05-30T08:45:05Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/laravel-cors-2step-solution/"
heroImage: "/images/wordpress/2023/10/christian-wiediger-WkfDrhxDMC8-unsplash.jpg"
heroImageAlt: "鍵盤照片"
---

Laravel 11 的跨來源 JSON API 可以先用 `php artisan config:publish cors` 產生設定檔，再把前端的完整來源填進 `allowed_origins`。本文以 **Laravel 11.57.2、PHP 8.4.28** 驗證，適用於前後端來源不同、前端用 JSON 送出 `POST` 且請求不帶 Cookie 的情境。這種情況下，`supports_credentials` 維持 `false`。

## 1. 設定允許的前端來源

在現有的 Laravel 11 專案根目錄執行以下指令。若已有 `config/cors.php`，直接編輯即可。

```bash
php artisan config:publish cors
```

把 `config/cors.php` 改成以下內容。本機前端使用 `http://127.0.0.1:5173`，即使後端也在 `127.0.0.1`，連接埠不同就屬於跨來源。部署時請填入前端實際使用的通訊協定、主機名稱與連接埠。

```php
<?php

return [
    'paths' => ['api/*'],
    'allowed_methods' => ['POST'],
    'allowed_origins' => ['http://127.0.0.1:5173'],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Content-Type'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

`paths` 決定哪些路由套用這份設定，因此 `/api/ping` 會符合 `api/*`。`allowed_methods` 填實際請求要用的 `POST`，Laravel 的 CORS 中介層會處理符合條件的 `OPTIONS` 預檢。`max_age` 控制的是預檢結果的快取時間。

## 2. 用一條 JSON API 重現

在 `routes/api.php` 新增測試路由。若既有檔案已匯入 `Route`，只需加入路由本身。

```php
<?php

use Illuminate\Support\Facades\Route;

Route::post('/ping', fn () => response()->json(['ok' => true]));
```

若專案還沒有載入 `routes/api.php`，在 `bootstrap/app.php` 現有的 `withRouting(...)` 引數中加入 `api: __DIR__.'/../routes/api.php'`。沿用預設的 `api` 前綴後，完整路徑為 `/api/ping`。清除設定快取並啟動後端。

```bash
php artisan config:clear
php artisan serve --host=127.0.0.1 --port=8000
```

把下列內容存成 `cors-front/index.html`。在專案根目錄另開一個終端機，執行 `php -S 127.0.0.1:5173 -t cors-front`，再用瀏覽器開啟 `http://127.0.0.1:5173/`。

```html
<!doctype html>
<html lang="zh-TW">
<head><meta charset="utf-8"><title>Laravel CORS 驗證</title></head>
<body>
  <button id="send" type="button">送出測試請求</button>
  <pre id="result"></pre>
  <script>
    const result = document.querySelector("#result");

    document.querySelector("#send").addEventListener("click", async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/ping", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "omit",
          body: JSON.stringify({}),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        result.textContent = JSON.stringify(await response.json());
      } catch (error) {
        result.textContent = `請求失敗（${error.message}）`;
      }
    });
  </script>
</body>
</html>
```

## 3. 確認瀏覽器與預檢結果

開啟瀏覽器開發者工具的「網路」面板，再按「送出測試請求」。這個跨來源請求帶有 `Content-Type: application/json`，瀏覽器會先送 `OPTIONS` 預檢。這次實測預檢回傳 **HTTP 204**，接著 `POST` 回傳 **HTTP 200**，前端顯示 `{"ok":true}`。

也可以在另一個終端機單獨檢查預檢回應。使用 Windows PowerShell 時，同一行的 `curl` 請改成 `curl.exe`。

```bash
curl -i -X OPTIONS http://127.0.0.1:8000/api/ping -H "Origin: http://127.0.0.1:5173" -H "Access-Control-Request-Method: POST" -H "Access-Control-Request-Headers: content-type"
```

檢查回應是否包含下列資訊。HTTP 標頭名稱不區分大小寫。

- `Access-Control-Allow-Origin: http://127.0.0.1:5173`
- `Access-Control-Allow-Methods` 包含 `POST`
- `Access-Control-Allow-Headers` 包含 `content-type`

判斷預檢是否通過時，要比對回應標頭與請求來源。把指令的 `Origin` 改為未列入設定的 `http://127.0.0.1:5174`，實測仍回傳 `204`，但 `Access-Control-Allow-Origin` 仍是設定中的 `http://127.0.0.1:5173`。兩者不符，瀏覽器就會停止，不會送出後續的 `POST`。檢查時請核對瀏覽器實際送出的來源，尤其是 `localhost` 和 `127.0.0.1` 的差別。

## 如果用 Sanctum Cookie 登入

Sanctum 的 SPA 驗證使用工作階段 Cookie。這種情況應指定實際前端來源，將 `supports_credentials` 設為 `true`，並依官方文件設定有狀態的前端網域、工作階段 Cookie 及 CSRF 流程。帶 Cookie 的請求必須收到對應的 `Access-Control-Allow-Origin`，瀏覽器不接受 `*`。本文重現的是無 Cookie 的 API，Sanctum 登入請依各專案設定驗證。

## 參考資料

- [Laravel 11 路由與 CORS 設定](https://laravel.com/php/docs/11.x/routing#cors)
- [Laravel 11 Sanctum 的 CORS 與 Cookie 設定](https://laravel.com/php/docs/11.x/sanctum#cors-and-cookies)
- [MDN 跨來源資源共享與預檢請求](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
