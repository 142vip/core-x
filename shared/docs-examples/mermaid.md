图表右上角是操作区。先在[思维导图](#思维导图)里点加号，拖到「发布」分支，再点全屏。退出后仍能看到刚才的分支。点百分比可以还原并居中。

默认情况下滚轮用于翻页。点手掌或加减号后，滚轮改为缩放图表。再点一次手掌或按 `Esc` 就能继续翻页。

手机上点「全屏查看」，双指缩放，单指移动。用键盘时，先按 `Tab` 聚焦图表，再用 `+`、`-` 缩放，方向键平移，`0` 还原，`Esc` 退出全屏。下载 SVG 得到的是整张图，不是当前视野的截图。

## 流程图

发布前先检查站内链接。遇到失效链接就返回修改，再检查一次。这里用 `LR` 从左向右画；步骤多时，改成 `TD` 可以让图从上向下排。

```mermaid
flowchart LR
  A[提交文章] --> B{链接有效吗？}
  B -->|是| C[发布]
  B -->|否| D[修正链接]
  D --> B
```

## 时序图

作者和编辑各占一列，消息按时间从上往下读。`alt` 和 `else` 表示同一次审稿可能得到的两种结果。

```mermaid
sequenceDiagram
  participant A as 作者
  participant E as 编辑
  A->>E: 提交草稿
  alt 审稿通过
    E-->>A: 确认发布日期
  else 需要修改
    E-->>A: 标出待核实的数据
    A->>E: 补上数据来源
  end
```

## 状态图

流程图画操作，状态图只关心稿件现在处于什么状态。比如「退回」是操作，「草稿」才是退回后的状态。

```mermaid
stateDiagram-v2
  direction LR
  state "草稿" as Draft
  state "待审" as Review
  state "已发布" as Published
  [*] --> Draft
  Draft --> Review: 提交
  Review --> Draft: 退回
  Review --> Published: 发布
  Published --> [*]
```

## 思维导图

下面是一份文档站上线前的检查清单。根节点在左侧，沿连线向右读。以「内容」为例，「代码」和「链接」同级，「从空目录安装」再缩进一级，就挂在了「代码」下面。

```mermaid
mindmap
  root((文档站上线))
    内容
      代码
        从空目录安装
        执行示例命令
        对照预期输出
      链接
        检查站内锚点
        排查失效外链
    导航
      桌面端
        展开分类
        核对当前页
      手机端
        打开菜单
        进入二级页面
    阅读
      深浅模式
        检查文字对比度
        核对图表配色
      小屏幕
        预览长表格
        放大思维导图
    发布
      预览
        检查静态资源路径
        刷新子页面
      上线
        核对首页版本
        试搜一篇新文章
```

## 类图

文章对象负责发布，修订对象记录每一版的内容。实心菱形在文章一侧，表示修订是文章的一部分。`1..*` 表示文章至少有一版。

```mermaid
classDiagram
  direction LR
  class Article {
    +String title
    +publish()
  }
  class Revision {
    +int version
    +String content
  }
  Article "1" *-- "1..*" Revision
```

## 实体关系图

把文章和修订记录存成两张表。`PK` 标记主键，`FK` 标记外键。每条修订记录的 `article_id` 都指向一篇文章的 `id`。

```mermaid
erDiagram
  ARTICLE ||--|{ REVISION : has
  ARTICLE {
    int id PK
    string title
  }
  REVISION {
    int id PK
    int article_id FK
    int version
    string content
  }
```

## 任务看板

看板按进度给任务分组。每列写一个阶段，任务往下缩进一级。配图画好后，把 `figures[补配图]` 这一行移到 `done` 下面。

```mermaid
kanban
  todo[待处理]
    links[检查链接]
  doing[进行中]
    figures[补配图]
    review[校对文字]
  done[已完成]
    draft[写初稿]
```

## 甘特图

初稿写完后，校对和配图可以同时开始。排版要等两项都做完，所以写成 `after proof art`。把配图工期从 `1d` 改成 `3d`，看看排版会从哪天开始。

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %m-%d
  tickInterval 1day
  todayMarker off
  初稿 :draft, 2026-04-06, 2d
  校对 :proof, after draft, 2d
  配图 :art, after draft, 1d
  排版 :layout, after proof art, 1d
```

## 时间线

如果只需要列出每次发布改了什么，用 `timeline` 就够了。同一版有多项改动时，在版本号后用冒号分隔。

```mermaid
timeline
  v1.0 : 发布入门教程
  v1.1 : 补充配图 : 修正示例
  v1.2 : 增加索引
```

## 四象限图

横轴是修改成本，纵轴是对读者的影响，坐标取值都在 0 到 1 之间。左上角的「修复死链」成本低、影响大，适合先做。这里的坐标是编辑的估计，不是工时或点击率。

```mermaid
quadrantChart
  x-axis "成本低" --> "成本高"
  y-axis "影响小" --> "影响大"
  quadrant-1 "安排专人"
  quadrant-2 "优先处理"
  quadrant-3 "顺手修改"
  quadrant-4 "暂缓"
  "修复死链": [0.2, 0.75]
  "重写教程": [0.75, 0.72]
  "统一标点": [0.25, 0.22]
  "重画封面": [0.78, 0.24]
```

## 用户旅程图

读者从搜索到跑通示例，哪一步最费劲？用 `journey` 记录每步的体验。这里按 1 到 5 分打分，分数越高越顺利。安装依赖只有 2 分，可以先检查教程有没有写清运行环境。

```mermaid
journey
  section 找到教程
    站内搜索: 5: 读者
    阅读说明: 4: 读者
  section 动手试验
    安装依赖: 2: 读者
    运行示例: 5: 读者
```

## Git 分支图

在 `illustrations` 分支补图的同时，主分支修复了错别字。合并前先用 `checkout main` 切回接收改动的分支。

```mermaid
gitGraph
  commit id: "初稿"
  branch illustrations
  commit id: "补图"
  checkout main
  commit id: "勘误"
  merge illustrations
```

## 饼图

编辑部这个月发了 20 篇文章。饼图回答的是「各类文章占多少」，`showData` 让图例同时列出篇数。这里填的是原始数量，不需要先算百分比。

```mermaid
pie showData
  "教程" : 10
  "问答" : 6
  "随笔" : 4
```

## 柱状图与折线图

下面是同一个月的每周发文量。表格便于查数，图里用柱子表示实际篇数、折线表示计划篇数。第二周少发一篇，第三周补齐，全月实际和计划都是 20 篇。

| 周次 | 第一周 | 第二周 | 第三周 | 第四周 |
| --- | ---: | ---: | ---: | ---: |
| 实际（篇） | 4 | 4 | 7 | 5 |
| 计划（篇） | 4 | 5 | 6 | 5 |

```mermaid
xychart-beta
  x-axis ["第一周", "第二周", "第三周", "第四周"]
  y-axis "篇数" 0 --> 8
  bar [4, 4, 7, 5]
  line [4, 5, 6, 5]
```

柱子与对应周次的刻度居中对齐，柱宽最多 32 个 SVG 单位。`bar` 和 `line` 的数据都按横轴顺序填写。只想看实际篇数就删掉 `line` 这一行，只想看计划的变化就删掉 `bar`。

## 雷达图

给同一篇教程的初稿和修订稿打分，满分都是 5 分。`axis` 决定指标顺序，`curve` 按这个顺序填写分数。两版的准确性都是 5 分，变化最大的是示例能否复现。

```mermaid
radar-beta
  axis a["准确性"], b["可读性"], c["可复现性"], d["完整性"], e["简洁性"]
  curve first["初稿"]{5, 3, 2, 3, 4}
  curve second["修订稿"]{5, 4, 5, 4, 4}
  min 0
  max 5
```

## 横向柱状图

把文章按阅读时长分组。标签较长时，用 `horizontal` 让类别沿纵轴排开，横向长度表示篇数。三组分别是 6、10 和 4 篇。

```mermaid
xychart-beta horizontal
  x-axis ["5 分钟以内", "超过 5 分钟至 10 分钟", "超过 10 分钟"]
  y-axis "文章数" 0 --> 12
  bar [6, 10, 4]
```

## 长时序图

一篇文章从提交到读者打开，经过哪些系统？用全屏查看，放大后沿时间线对照「构建完成」和「刷新缓存」两步。回到正文时，页面不应跳到第一张图。

```mermaid
sequenceDiagram
  participant A as 作者
  participant R as 代码仓库
  participant C as 构建服务
  participant S as 静态资源存储
  participant D as 边缘缓存
  participant B as 读者浏览器
  A->>R: 提交文章
  R->>C: 触发构建
  C->>C: 检查链接并生成静态页面
  C->>S: 上传页面和资源
  S-->>C: 写入成功
  C-->>R: 构建完成
  C->>D: 刷新缓存
  B->>D: 请求文章
  D->>S: 获取新页面
  S-->>D: 返回 HTML
  D-->>B: 返回文章
```
