# KE Studio 首頁

## 本機預覽

```powershell
pnpm dev
```

## 更換首頁右側的精選小工具

1. 開啟 `src/pages/index.astro`。目前 `<HeroSection>` 裡放的是 `<RippleDemo />`，也就是右側的水波紋展示。
2. 把新作品做成 `src/components/` 底下的 Astro 元件。元件內放作品畫面或互動展示，以及指向作品頁或文章的連結。
3. 在 `src/pages/index.astro` 更換上方的元件 import，並把 `<RippleDemo />` 換成新元件。左側文案、手機版排列和「小工具」按鈕的定位由 `src/components/HeroSection.astro` 提供。
4. 用 `pnpm dev` 檢查桌面與手機版，確認「小工具」能跳到右側展示，且作品或文章連結可開啟。完成後執行 `pnpm build`。

目前的水波紋由 `src/components/RippleDemo.astro` 以原生 Canvas 繪製。右側文章連結指向 `/blog/pixijs-shockwave/`。若只要改展示名稱或文章連結，可以直接編輯該元件。

- [PixiJS 官方 API 文件](https://pixijs.download/release/docs/index.html)
- [PixiJS Filters 的 ShockwaveFilter](https://filters.pixijs.download/main/docs/ShockwaveFilter.html)
