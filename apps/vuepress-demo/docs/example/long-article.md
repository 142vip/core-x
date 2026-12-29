---
title: 长文章与多级目录
icon: ri:article-line
date: 2026-12-28
category:
  - 示例
  - 长文验证
tag:
  - 目录
  - 回到顶部
  - 长文
---

# 长文章与多级目录

打开目录，跳到「第四章 Dock 与回到顶部」，再点向上箭头返回这里。手机上可以单独滚动目录，不必先滚动正文。

## 第一章 站点配置封装

`defineVipVuepressConfig` 不修改入参，返回补全默认项后的新对象；`getVipHopeTheme` 返回可直接用于站点配置的主题对象。

### 1.1 默认配置

- `locales` 与 `lang`：未传时补全中文站点默认值
- 默认主题：未传 `theme` 时补 `getVipHopeTheme()`
- Vite bundler 与 `shouldPrefetch: false`

#### 1.1.1 配置冲突时以谁为准

站点配置优先。普通对象按字段合并，数组和 `markdown.highlighter` 整体替换。

### 1.2 配置示例

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '@142vip/vuepress',
  description: 'VuePress 使用最佳实践',
  theme: getVipHopeTheme({
    navbar: [
      { text: '首页', link: '/' },
    ],
  }),
}, {
  appBuildLog: { version: '0.0.1-alpha.32' },
})
```

## 第二章 主题视觉增强

主题增强按项拆分，可按需关闭；任一增强项或 Dock 启用时都会注入表面层令牌（导航配色、浮层间距与阴影）。

### 2.1 正文与浮层

正文和侧栏保持同色，侧栏用主题色和加粗文字标记当前页。切换到深色模式后，检查行内代码、链接和目录是否仍能辨认。

### 2.2 动效规范

所有增强动效统一使用 `--vip-motion-fast` / `--vip-motion-normal` / `--vip-motion-slow` 三档时长与统一缓动，并在 `prefers-reduced-motion: reduce` 下降级为近似瞬时。

#### 2.2.1 交互反馈

- 悬停：边框与底色变化
- 按下：轻微缩放
- 键盘聚焦：`focus-visible` 外描边

## 第三章 导航与侧边栏

### 3.1 导航栏

桌面端支持多级飞出菜单，移动端为逐级展开的折叠菜单；顶栏以细线分隔正文。

### 3.2 侧边栏

桌面侧栏固定展开，用缩进和字重区分章节。手机上点左下角的侧栏按钮，再点分组标题收起或展开。

### 3.3 目录

点「目录」中的标题跳到对应段落。窄屏目录可独立滚动，宽屏目录常驻右侧。

## 第四章 Dock 与回到顶部

### 4.1 联系作者

本站窄屏下先点更多，再点气泡图标。联系面板展示公众号、微信二维码与平台链接，可用 Escape 收起。

### 4.2 专栏外链

点指南针图标，可看到官网、408 和 JSC 的入口。宽屏上三个入口呈扇形展开，窄屏上横向排列。

### 4.3 回到顶部

回到顶部按钮在滚动超过阈值后出现，点击后返回页首。

## 第五章 内容增强

### 5.1 贡献者

贡献者以无序列表上下排列，最多直接展示 5 位，超出后折叠并由用户主动展开。

#### 5.1.1 frontmatter 覆盖

```yaml
contributors:
  - name: 储凡
```

### 5.2 更新日志

更新日志来自 Git 提交信息，每条只取提交首行并按行内 Markdown 渲染，支持链接、强调、行内代码等行内语法。点击文末日志头部即可展开或收起，每页最多显示 10 条，窄屏保留日期和编号，过长的摘要以省略号结尾。

## 第六章 构建与验证

在 core-x 根目录依次执行以下命令。

### 6.1 构建主题

```bash:no-line-numbers
pnpm --dir packages/vuepress build
```

### 6.2 构建演示站

```bash:no-line-numbers
pnpm --dir apps/vuepress-demo build
```

### 6.3 多尺寸检查

| 尺寸 | 检查重点 |
| --- | --- |
| `1440px` | 右侧常驻目录、Dock 位置、导航栏多级菜单 |
| `1024px` | 左下角目录浮层与侧边栏避让 |
| `768px` | 平板侧边栏、导航栏折叠菜单 |
| `390px` | 移动端侧边栏抽屉、目录浮层、Dock 与操作组 |

## 第七章 常见问题

### 7.1 样式未生效

确认修改 `packages/vuepress/src` 后重新执行 `pnpm build`，演示站加载的是 `dist` 产物。

### 7.2 回到顶部不显示

默认滚动阈值是 `320px`，可通过 `dock.backToTopThreshold` 调整；`dock.backToTop: false` 可关闭该按钮。

### 7.3 目录为空

目录只收集配置的标题层级，本演示站为 `[2, 3, 4]`；只有一级标题的页面目录为空属于预期表现。

## 第八章 扩展阅读

- [指南首页](../guide/README.md)
- [主题配置](../guide/configuration.md)
- [右下角 Dock](../guide/theme/dock.md)
- [内容增强](../guide/theme/content.md)

::: tip 回到顶部验证
继续向下滚动，右下角会出现只含向上箭头的回到顶部按钮；点击后平滑回到页面顶部，按钮随后隐藏。
:::
