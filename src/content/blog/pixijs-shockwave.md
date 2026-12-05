---
title: "PixiJS 8 水波效果怎麼做？ShockwaveFilter 最小範例"
description: "用 PixiJS 8.9.2 和 pixi-filters 6.1.5 重現水波效果，了解如何更新濾鏡時間，以及振幅、波長、速度與半徑如何改變畫面。"
pubDate: "2024-04-10T13:47:20Z"
author: "老安"
category: "程式設計"
sourceUrl: "https://kestudio.com.tw/pixi-js-shockwavefilter/"
additionalCategories: ["pixi.js"]
heroImage: "/images/wordpress/2024/04/pixi-js-ShockwaveFilter.jpg"
heroImageAlt: "ShockwaveFilter"
---

在 PixiJS 裡，把 `ShockwaveFilter` 掛到要扭曲的圖形或容器，再用 `app.ticker` 每幀累加濾鏡的 `time`（秒），就能讓水波從指定位置向外擴散。以下範例以 **PixiJS 8.9.2**、**pixi-filters 6.1.5** 和 WebGL 驗證，使用程式畫出的網格來觀察扭曲，不需要另外下載圖片。

## 1. 安裝套件並重現水波

把下面的 `index.html` 存到一個空資料夾，在該資料夾執行：

```bash
npm install --prefix . --no-save pixi.js@8.9.2 pixi-filters@6.1.5
python -m http.server 5173 --bind 127.0.0.1
```

啟動後用支援 WebGL 的瀏覽器開啟 `http://127.0.0.1:5173/`。這份 HTML 使用兩個套件隨附的瀏覽器版本，載入順序是 PixiJS，再載入 PixiJS Filters。

```html
<!doctype html>
<html lang="zh-TW">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>PixiJS 水波測試</title>
  <style>
    canvas { display: block; max-width: 100%; height: auto; margin-top: 12px; }
  </style>
</head>
<body>
  <button id="play" type="button" disabled>播放水波</button>
  <div id="scene"></div>

  <script src="./node_modules/pixi.js/dist/pixi.min.js"></script>
  <script src="./node_modules/pixi-filters/dist/pixi-filters.js"></script>
  <script type="module">
    const { Application, Graphics } = PIXI;
    const { ShockwaveFilter } = PIXI.filters;
    const width = 480;
    const height = 300;
    const app = new Application();
    await app.init({ width, height, preference: "webgl" });
    document.querySelector("#scene").append(app.canvas);

    const grid = new Graphics()
      .rect(0, 0, width, height)
      .fill(0x142435);

    for (let x = 0; x <= width; x += 20) {
      grid.moveTo(x, 0).lineTo(x, height);
    }
    for (let y = 0; y <= height; y += 20) {
      grid.moveTo(0, y).lineTo(width, y);
    }
    grid.stroke({ color: 0x70d7ed, width: 2 });
    app.stage.addChild(grid);

    const wave = new ShockwaveFilter({
      center: { x: width / 2, y: height / 2 },
      radius: 190,
      wavelength: 80,
      amplitude: 38,
      speed: 95,
      brightness: 1.35,
    });
    wave.enabled = false;
    grid.filterArea = app.screen;
    grid.filters = [wave];

    const play = document.querySelector("#play");
    play.addEventListener("click", () => {
      wave.time = 0;
      wave.enabled = true;
    });
    play.disabled = false;

    app.ticker.add((ticker) => {
      if (!wave.enabled) return;
      wave.time += ticker.deltaMS / 1000;
      if (wave.time >= wave.radius / wave.speed) {
        wave.enabled = false;
      }
    });
  </script>
</body>
</html>
```

按下「播放水波」後，水波從中央開始往外推，經過的網格線會暫時彎曲，約兩秒後恢復筆直。再按一次會從中央重新開始。`grid.filterArea = app.screen` 讓濾鏡區域與畫布對齊，所以這個範例的 `center` 可直接填畫布上的像素座標。

## 2. 調整哪些參數？

| 參數 | 畫面上的影響 |
| --- | --- |
| `center` | 波的起點。把 `x` 改為 `width / 3`，水波就會從中央偏左的位置出發。 |
| `radius` | 波到達的最遠半徑。此範例用正數，波接近這個半徑時會逐漸減弱。 |
| `wavelength` | 受影響的環帶寬度。數值越大，波經過時同時被扭曲的區域越寬。 |
| `amplitude` | 扭曲的強度。從 `38` 降到 `15`，同一段網格線的彎曲幅度會變小。 |
| `speed` | 波向外擴散的速度，單位是像素／秒。由 `95` 加到 `190` 時，到達相同半徑所需時間會從約兩秒縮短為約一秒。 |
| `brightness` | 波經過時的亮度倍率。設為 `1` 會保留扭曲，但不額外提亮。 |
| `time` | 波已播放的秒數。`ticker.deltaMS` 的單位是毫秒，除以 `1000` 後再加到 `time`。想重播時將它歸零。 |

## 參考資料

- [PixiJS 8 Application 官方指南](https://pixijs.com/8.x/guides/components/application)
- [PixiJS 8 Ticker 官方指南](https://pixijs.com/8.x/guides/components/ticker)
- [PixiJS Filters 的 ShockwaveFilter 官方 API](https://pixijs.io/filters/docs/ShockwaveFilter.html)
