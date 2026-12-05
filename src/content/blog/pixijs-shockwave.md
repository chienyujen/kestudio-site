---
title: "pixi.js 水波與漣漪的濾鏡設定"
description: "用 PixiJS 的 ShockwaveFilter 做出從點擊位置向外擴散的漣漪。"
pubDate: "2024-06-10"
author: "老安"
category: "前端開發"
---

## 套件安裝

```bash
npm install pixi-filters
```

## 基本寫法

引入 pixi.js 與 pixi-filters 後，可以這樣使用 ShockwaveFilter：

```javascript
import * as PIXI from 'pixi.js';
import { ShockwaveFilter } from 'pixi-filters';

const app = new PIXI.Application({
  width: 800,
  height: 600,
  backgroundColor: 0x1099bb,
});
document.body.appendChild(app.view);

// 建立 ShockwaveFilter
const shockwaveFilter = new ShockwaveFilter([400, 300], {
  amplitude: 30,
  wavelength: 160,
  brightness: 1,
  radius: 200,
});

// 套用至 stage
app.stage.filters = [shockwaveFilter];

// 動畫更新
app.ticker.add((delta) => {
  shockwaveFilter.time += 0.01 * delta;
});
```

## 參數說明

| 參數 | 說明 |
|------|------|
| `amplitude` | 波紋的振幅大小 |
| `wavelength` | 波長，影響波紋間距 |
| `brightness` | 亮度調整 |
| `radius` | 波紋擴散半徑，設 `-1` 為無限擴散 |

## 進階：點擊產生水波

```javascript
app.view.addEventListener('click', (event) => {
  const pos = [event.clientX, event.clientY];
  shockwaveFilter.center = pos;
  shockwaveFilter.time = 0;
});
```

這樣就能做出點哪裡、水波從哪裡發散的效果！
