import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // 所有 /api/linovelib 的请求都会转发到 https://www.linovelib.com
      "/novels": {
        target: "https://www.linovelib.com",
        changeOrigin: true, // 改变请求头的 Origin 为 target
        secure: true, // 如果是 https，启用 TLS 验证
        rewrite: (path) => path.replace(/^\/novels/, ""), // 去掉前缀
        headers: {
          Cookie:
            "Hm_lvt_ef8d5b3eafdfe7d1bbf72e3f450ad2ed=1780372696,1780385972,1780448112,1780470252; HMACCOUNT=BDD8B44BC45EA25F;cf_clearance=HlKqe71pp4xBie6sWP.tG1P3LA1RjEurc7eATnyg2ic-1780498096-1.2.1.1-",
        },
      },

      // 详情页会出现pc端少于pe端的情况
      "/detail": {
        target: "https://www.bilinovel.com",
        changeOrigin: true, // 改变请求头的 Origin 为 target
        secure: true, // 如果是 https，启用 TLS 验证
        rewrite: (path) => path.replace(/^\/detail/, ""), // 去掉前缀
        headers: {
          Referer: "https://www.bilimanga.net", // 修改为目标服务器的Referer
          Cookie:
            "night=0; cf_clearance=F_.fG4.Vur2cU00VYxb_o7VYQUZ8ibcn98OkHI3seRQ-1722417495-1.0.1.1-IifSehhe2tiMJdUfV0zGLXbxfjRS1BE63KeCzwHOVsHCmbD0RX2QcmMGwHqtL7alBmuLP_3fIj1WTq7wae4rRA;",
          "Upgrade-Insecure-Requests": "1",
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        },
      },

      // 阅读页插图,以及大部分详情页封面
      "/illusion": {
        target: "https://img3.readpai.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/illusion/, ""),
        headers: {
          Referer: "https://www.bilinovel.com/",
          "User-Agent":
            "Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1",
          authority: "img3.readpai.com",
          Cookie:
            "night=0;cf_clearance=VJhFS0yOb8YuKi1vv7ADXOCLybdOGnLV0lCTJHzlCXY-1717724309-",
        },
      },

      // 本地
      "/base": {
        target: "http://localhost:3000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/base/, ""),
      },
    },
  },
})
