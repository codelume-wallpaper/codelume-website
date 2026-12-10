# 码镜 Codelume 官网

码镜是 macOS 动态壁纸应用。这个仓库维护产品展示、Mac 安装包下载、帮助中心和 Paddle 结账页面。前端使用 React、TypeScript 和 Vite，下载接口由 Cloudflare Pages Worker 从 R2 读取版本信息。

[官网](https://codelume.app/) · [下载 Mac 版](https://codelume.app/download) · [帮助中心](https://codelume.app/help)

## 本地开发

建议使用 Node.js 22 和 pnpm 10.24.0。在仓库根目录运行以下命令，然后打开 [localhost:8080](http://localhost:8080)。

```sh
pnpm install --frozen-lockfile
pnpm dev --mode production
```

- **编辑页面和文案**时，Vite 会热更新，无需支付配置。
- **验证 Pro 报价**时，将 [.env.example](.env.example) 复制为 `.env.local`，填入正式 Paddle 客户端令牌和 Pro 价格 ID，重启开发服务器。`VITE_PADDLE_PRO_PRICE_ID` 应与后端结账使用的 `PADDLE_PRICE_ID` 一致。验证结账流程需从应用内发起购买。
- **验证下载列表**时，本地 Vite 将版本列表和更新说明请求转发到官网的公开接口，数据来自绑定 R2 的 Pages Worker。本地可运行 `pnpm test` 检查版本排序和更新说明，也可查看[线上版本接口](https://codelume.app/api/releases)。

## 检查与部署

```sh
pnpm lint
pnpm exec tsc --noEmit -p tsconfig.app.json
pnpm test
pnpm build
```

日常开发在 `dev`。发布时，Cloudflare Pages 使用生产环境变量从 `main` 构建并部署 `dist/`。网站与 Mac 应用分别发版。[Pages 和 R2 配置](wrangler.jsonc)

## 内容维护

| 内容 | 修改位置 |
| --- | --- |
| 页面与路由 | [路由入口](src/App.tsx)、[页面](src/pages/)和[首页组件](src/components/) |
| 九种界面语言 | [翻译文件](src/i18n/locales/) |
| 帮助中心 | [分类卡片](docs/codelume-help-content.md)、[应用](docs/codelume.md)、[工坊](docs/codelume-studio.md)、[壁纸包协议](docs/codelume-bundle-protocol.md) |
| 服务条款、隐私和退款政策 | [中英文法律文档](docs/legal/) |
| Mac 版本更新说明 | [各版本 TXT 源文件](docs/releases/) |

### 首页视频

轮播视频来自公开桶 `codelume-storage-public` 的 `website/videos/b80fd1ba3837/`。更换片段时先上传新的 MP4，验证公开链接能播放并支持拖动进度，再更新[轮播组件](src/components/HeroVideoCarousel.tsx)和[对应的封面图](public/images/hero/)。视频文件保存在 R2，封面随网站构建。

### 下载页与更新说明

将安装包和同版本说明上传到公开桶的 `releases/` 目录。以下是同一版本的两个对象名。

```text
releases/Codelume-6.1.0.dmg
releases/Codelume-6.1.0.txt
```

下载页按版本号排序，自动展示最新安装包和历史版本。每版使用一个 UTF-8 TXT，最大 64 KiB。先写英文默认说明，再用独占一行的 `--- translations ---` 分隔译文。每段以 `[zh]` 等语言标签单独起行。缺少对应译文或格式有误时，页面显示英文默认说明。[九语 TXT 示例](docs/releases/Codelume-6.1.0.txt) · [下载接口实现](public/_worker.js)

## 许可证

本仓库的网站源码采用 [Apache License 2.0](LICENSE)。码镜的名称、标识以及网站展示的壁纸、视频和预览图由各自权利人保留权利。如需使用这些素材，请遵循其单独标明的许可或联系权利人。
