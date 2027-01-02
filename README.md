# @142vip/core-x

`core-x` 收录了 142VIP 的 TypeScript 工具库、Node.js 框架扩展和文档主题。各模块独立发布到 npm，安装和用法见 [`packages/`](packages/) 下各包的 README。[`apps/`](apps/) 下的示例通过 pnpm 工作区使用本地包。

[开发文档](https://142vip.github.io/core-x/) · [API 参考](https://142vip.github.io/core-x/docs/apis/) · [版本迭代](https://142vip.github.io/core-x/changelogs/core-x/changelog.html) · [Netlify 备用](https://pkg-x.netlify.app/)

## 在线示例

| 站点 | 可以查看的内容 | 本地运行 |
| --- | --- | --- |
| [VuePress](https://142vip.github.io/core-x/vuepress-demo/) | 博客、专栏、搜索、图表和外链确认 | [`vuepress-demo`](apps/vuepress-demo/README.md) |
| [VitePress](https://142vip.github.io/core-x/vitepress-demo/) | 文档主题、表格、项目目录和代码示例 | [`vitepress-demo`](apps/vitepress-demo/README.md) |
| [数据源控制台](https://142vip.github.io/core-x/data-source-demo/) | 只读示例，浏览表结构、字段与日志 | [`data-source-demo`](apps/data-source-demo/README.md) |

[`egg-demo`](apps/egg-demo/README.md) 和 [`nest-demo`](apps/nest-demo/README.md) 需要 `Node.js` 服务，按各自的 `README.md` 在本机运行。

## 开源模块

- [`@142vip/agent-skills`](https://www.npmjs.com/package/@142vip/agent-skills)
- [`@142vip/axios`](https://www.npmjs.com/package/@142vip/axios)
- [`@142vip/changelog`](https://www.npmjs.com/package/@142vip/changelog)
- [`@142vip/commit-linter`](https://www.npmjs.com/package/@142vip/commit-linter)
- [`@142vip/copyright`](https://www.npmjs.com/package/@142vip/copyright)
- [`@142vip/data-source`](https://www.npmjs.com/package/@142vip/data-source)
- [`@142vip/egg-axios`](https://www.npmjs.com/package/@142vip/egg-axios)
- [`@142vip/egg-grpc-client`](https://www.npmjs.com/package/@142vip/egg-grpc-client)
- [`@142vip/egg-grpc-server`](https://www.npmjs.com/package/@142vip/egg-grpc-server)
- [`@142vip/egg-mysql`](https://www.npmjs.com/package/@142vip/egg-mysql)
- [`@142vip/egg-redis`](https://www.npmjs.com/package/@142vip/egg-redis)
- [`@142vip/egg-sequelize`](https://www.npmjs.com/package/@142vip/egg-sequelize)
- [`@142vip/egg-swagger`](https://www.npmjs.com/package/@142vip/egg-swagger)
- [`@142vip/egg-validate`](https://www.npmjs.com/package/@142vip/egg-validate)
- [`@142vip/egg`](https://www.npmjs.com/package/@142vip/egg)
- [`@142vip/eslint-config`](https://www.npmjs.com/package/@142vip/eslint-config)
- [`@142vip/fairy-cli`](https://www.npmjs.com/package/@142vip/fairy-cli)
- [`@142vip/grpc`](https://www.npmjs.com/package/@142vip/grpc)
- [`@142vip/nest-logger`](https://www.npmjs.com/package/@142vip/nest-logger)
- [`@142vip/nest-redis`](https://www.npmjs.com/package/@142vip/nest-redis)
- [`@142vip/nest-starter`](https://www.npmjs.com/package/@142vip/nest-starter)
- [`@142vip/nest-typeorm`](https://www.npmjs.com/package/@142vip/nest-typeorm)
- [`@142vip/nest`](https://www.npmjs.com/package/@142vip/nest)
- [`@142vip/oauth2.0`](https://www.npmjs.com/package/@142vip/oauth2.0)
- [`@142vip/open-source`](https://www.npmjs.com/package/@142vip/open-source)
- [`@142vip/redis`](https://www.npmjs.com/package/@142vip/redis)
- [`@142vip/release-version`](https://www.npmjs.com/package/@142vip/release-version)
- [`@142vip/typeorm`](https://www.npmjs.com/package/@142vip/typeorm)
- [`@142vip/utils`](https://www.npmjs.com/package/@142vip/utils)
- [`@142vip/vitepress`](https://www.npmjs.com/package/@142vip/vitepress)
- [`@142vip/vuepress`](https://www.npmjs.com/package/@142vip/vuepress)

## 本地开发

开发环境建议与 CI 保持一致，使用 Node.js 22.22 或更新的 22.x 版本和 pnpm 9.6。首次克隆后，在仓库根目录安装依赖。安装脚本会编译 `@142vip/fairy-cli`，再按 [`fairy.config.ts`](fairy.config.ts) 构建工作区的包。

```bash
pnpm install --frozen-lockfile
pnpm dev  # http://localhost:8080/
```

站点首页在 [`docs/README.md`](docs/README.md)。修改模块源码后，先构建该包，再启动对应的示例。下面以 VitePress 主题为例。

```bash
pnpm --dir packages/vitepress build
pnpm --dir apps/vitepress-demo dev  # http://localhost:3080/
```

提交前运行 `pnpm --dir packages/vitepress test` 和 `pnpm --dir apps/vitepress-demo test`，分别验证主题逻辑和示例站的构建产物。

| 命令 | 用途 |
| --- | --- |
| `pnpm build:packages` / `pnpm build:apps` | 分别构建可发布模块和示例 |
| `npx fa lint` | 检查代码风格，加 `--fix` 可自动修复部分问题 |
| `pnpm check:package-docs` | 检查每个包的 README 和 FEATURES 是否齐全、章节是否完整 |
| `pnpm test` / `pnpm test:coverage` | 运行工作区测试或生成覆盖率报告 |
| `pnpm verify` | 依次检查代码、运行测试、构建主站 |
| `pnpm typedoc:md` | 从源码更新 API 页面和侧栏 |
| `pnpm typedoc` | 生成 API、Wiki 和独立 HTML，构建主站并检查链接 |
| `pnpm build:docs` / `pnpm build:docs-proxy` | 单独构建主站，分别挂载在 `/`、`/core-x/` |

### 更新 API 文档

- **修改接口**：同步修改源码注释和包内 `README.md` 的示例。用 `pnpm typedoc:md` 刷新 API 页面和侧栏。
- **整体发版**：运行 `pnpm release` 并选择 `main`。提交前自动执行 `pnpm typedoc`，生成文档并检查链接。单包发版不刷新全仓文档。

各命令的输出目录见 [TypeDoc 配置](.typedoc/README.md)。

## GitHub Pages

```bash
pnpm build:pages
pnpm preview:pages
```

打开 `http://localhost:8082/core-x/`。本地构建会重新生成 API 参考和 Wiki，并把主站、独立 API 和三个示例站写入 `dist/`。

主仓库的 `next` 或 `fix/cd` 分支收到推送后，工作流将 `dist/` 部署到 GitHub Pages，成功后再同步 GitHub Wiki。详见[目录映射与部署步骤](docs/tech.md)。

## 趋势

[![开源项目 Star 趋势](https://api.star-history.com/svg?repos=142vip%2Fcore-x%2C142vip%2F408csfamily%2C142vip%2Fjavascriptcollection&type=Date)](https://github.com/142vip/core-x)

## 贡献者

**感谢所有向仓库贡献代码的开发者**

[![仓库贡献者](https://contrib.rocks/image?repo=142vip/core-x)](https://github.com/142vip/core-x/graphs/contributors)

## 联系作者

欢迎关注公众号，或加微信交流使用中遇到的问题。**商务合作请备注来意。**

<div align="center" id="we-media-container">
    <img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/wechat/chu-fan-code-450x450.webp" width="152" alt="关注公众号">
    <img src="https://cdn.statically.io/gh/142vip/cdn_service@main/apps/media/wechat/chu-fan-443-450x450.jpg" width="152" alt="添加微信好友">
</div>

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
