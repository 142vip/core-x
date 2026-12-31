---
title: 安装与启动
icon: lucide:rocket
---

# 安装与启动

先准备一个有 `package.json` 的空项目。`@142vip/vuepress` 已提供站点命令、主题和构建工具，安装一个包即可。下面的配置和首页会在本站测试时单独构建。

## 安装依赖

::: code-tabs#package-manager

@tab pnpm
```bash
pnpm add -D @142vip/vuepress
```

@tab npm
```bash
npm install -D @142vip/vuepress
```

:::

## 新建两个文件

把 `vuepress.config.ts` 放在 `package.json` 旁边。`brand: false` 关闭 142VIP 的域名、作者、图标、联系方式和专栏预设，不影响导航、搜索和明暗切换。

@[code ts](@demo/starter.ts)

新建 `docs/README.md`，先写一个标题和一张表。这里第二列右对齐，方便比较进度。

@[code md](@demo/docs/.vuepress/starter/README.md)

## 预览和构建

在项目根目录运行第一条命令，打开终端输出的网址。试试搜索「本周更新」、切换外观。停止预览后运行第二条命令，发布 `docs/.vuepress/dist/` 目录中的静态文件。

::: code-tabs#package-manager

@tab pnpm
```bash
pnpm exec vuepress dev docs
pnpm exec vuepress build docs
```

@tab npm
```bash
npx vuepress dev docs
npx vuepress build docs
```

:::

## 保存后看效果

预览时，把 `docs/README.md` 里的一行正文改掉，保存后直接看浏览器。再新建 `docs/review.md`，首行写 `# 校对清单`。上面的配置按文件结构生成侧栏，稍后就能在侧栏和搜索结果中找到「校对清单」。如果自己写了侧栏链接，需要把新页面加到对应分组。

修改 `vuepress.config.ts` 后，开发服务会自动重启。平时直接运行 `vuepress dev docs` 即可。升级依赖后若预览仍使用旧缓存，可临时加一次 `--clean-cache`。

## 接下来做什么

- 希望首页有插图和按钮？参考[首页入口](./configuration.md#首页入口)。
- 需要用分类和标签整理文章？参考[搭建博客](./blog.md)。
- 发布在域名的子目录？先检查[部署路径](./search.md#发布到子目录)。
- 维护 142VIP 站点？在[业务专区](../vip/README.md)对照本站配置，选择要显示的入口。
