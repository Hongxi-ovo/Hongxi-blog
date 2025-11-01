// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxt/image", "@nuxt/ui", "@nuxthub/core"],
  css: ["~/assets/css/main.css"],
  hub: {
    // 📊 是否启用 NuxtHub 的 Analytics（分析）功能
    // 用于收集页面访问量、用户行为等统计信息
    // 默认关闭（false）
    analytics: false,
    // 📦 是否启用 Blob 存储（文件存储）功能
    // 可用于上传和存储图片、视频等二进制文件（类似 Cloudflare R2）
    // 开启后，你可以通过 Nuxt Hub 的 API 存取文件
    blob: false,
    // ⚡ 是否启用缓存（Cache）功能
    // 可用于存储临时数据，提升接口响应性能
    // 类似 Cloudflare KV 或 edge caching
    cache: false,
    // 🗄️ 是否启用数据库功能（Database）
    // 开启后可以使用 Nuxt Hub 内置的数据库功能（基于 SQLite 或 Cloudflare D1）
    // 通常用于存储结构化数据（如用户、文章、评论等）
    database: false,
    // 🔑 是否启用 KV（Key-Value）存储
    // 这是一个键值对数据库，用于快速存取简单数据
    // 例如保存会话、设置、缓存等
    kv: false,
    // 🌐 是否启用远程（Remote）Hub 连接
    // 当你的项目要连接到一个远程的 Nuxt Hub 实例（例如 Cloudflare 上的 Hub 服务）时启用
    // 如果是本地开发或自托管，通常为 false
    remote: false,
    // 📁 指定 Hub 文件存放目录
    // 用于定义本地存储数据库或文件的路径
    // 默认为空字符串（自动使用默认路径）
    dir: ".data/hub",
  },
});
