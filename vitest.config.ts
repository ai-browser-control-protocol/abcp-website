import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    env: {
      NEXT_PUBLIC_SITE_URL: "https://webcross.ai",
      NEXT_PUBLIC_SITE_URL_CN: "https://webcrossai.cn",
      NEXT_PUBLIC_CN_ORIGIN_URL: "https://cn-origin.webcross.ai",
      WEBCROSS_ACCOUNT_URL_CN: "https://account.cn.example",
      WEBCROSS_ACCOUNT_URL_GLOBAL: "https://account.global.example",
      WEBCROSS_R2_URL_CN: "https://mirror.example/installers",
    },
    server: { deps: { inline: ["next-intl"] } },
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
