---
title: "pixi.js 水波與漣漪的濾鏡設定"
description: "使用 PixiJS 的 ShockwaveFilter 設定水波效果，包含安裝方式與濾鏡參數。"
pubDate: "2024-04-10T13:47:20Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/pixi-js-shockwavefilter/"
additionalCategories: ["pixi.js"]
heroImage: "/images/wordpress/2024/04/pixi-js-ShockwaveFilter.jpg"
heroImageAlt: "ShockwaveFilter"
---

<h2>套件</h2>

```bash
// npm 安裝 pixi-filters
npm install pixi-filters
```

<h2>寫法</h2>

```javascript
import {ShockwaveFilter} from 'pixi-filters';
import {Sprite, Assets, Container, DisplacementFilter} from 'pixi.js';

// pixi.js v8.x addressMode set repeat 的用法
// 引入素材
const texture1 = await Assets.load("圖片路徑");
// texture 設定
texture1.source.addressMode  = 'repeat';
const sprite = new Sprite(texture1);
const displacementFilter = new DisplacementFilter(sprite);

const shockwaveFilter = new ShockwaveFilter(
    {
      center: {
        x: Math.random() * app.screen.width,   // 隨機 x 點
        y: Math.random() * app.screen.height,  // 隨機 y 點
      },
      radius: 160,   // 漣漪半徑
      wavelength: 65,// 漣漪波長
      amplitude: 100,// 漣漪震幅
      speed: 300,    // 漣漪速度
      time:1,        // 漣漪出現時間
      brightness:5,
    },
  );
```
