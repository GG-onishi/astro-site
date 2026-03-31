import { defineConfig } from 'astro/config';

// Vercel 上では本番ドメイン or デプロイURLが入る（OGP・絶対URL生成用）
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelPreview = process.env.VERCEL_URL;
const site = vercelProduction
  ? `https://${vercelProduction}`
  : vercelPreview
    ? `https://${vercelPreview}`
    : undefined;

export default defineConfig({
  ...(site ? { site } : {}),
});
