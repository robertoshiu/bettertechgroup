/**
 * 部署子路徑（單一來源，供 image loader / <video> 等不會自動加 basePath 的元素共用）。
 * 由 NEXT_PUBLIC_BASE_PATH 決定：Cloudflare Pages（根路徑）不設定；
 * GitHub Pages 專案頁面設為 "/bettertechgroup"。與 next.config.ts 的 basePath 同源。
 */
export const BASE_PATH: string = process.env.NEXT_PUBLIC_BASE_PATH || "";
