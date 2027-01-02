import type { MermaidConfig } from 'mermaid'

export type VipMermaidTheme = 'default' | 'dark' | 'forest' | 'neutral' | 'base'

/** 先用相同的字号和间距测量，再由页面变量着色；色盘变化无需重排布局。 */
export function createVipMermaidConfig(theme: VipMermaidTheme = 'default'): MermaidConfig {
  const dark = theme === 'dark'
  return {
    startOnLoad: false,
    securityLevel: 'strict',
    suppressErrorRendering: true,
    theme: theme === 'default' || dark ? 'base' : theme,
    look: 'classic',
    // 统一 11 / 12 的默认布局，避免同一份流程图在两站采用不同的路由点。
    layout: 'dagre',
    fontFamily: 'DM Sans, PingFang SC, Microsoft YaHei, sans-serif',
    // 给判断分支和标签留出空间，避免短箭头压住文字。
    flowchart: { useMaxWidth: false, curve: 'basis', padding: 10, nodeSpacing: 40, rankSpacing: 72 },
    sequence: { useMaxWidth: false, width: 94, height: 42, diagramMarginX: 12, actorMargin: 24, wrapPadding: 6, actorFontWeight: 600, messageFontWeight: 450 },
    state: { useMaxWidth: false },
    timeline: { useMaxWidth: false, leftMargin: 32, padding: 12 },
    // 默认按浏览器窗口绘制甘特图，缩回正文宽度后日期会小到无法阅读。
    gantt: { useMaxWidth: false, useWidth: 620, barHeight: 30, barGap: 8, fontSize: 14, sectionFontSize: 14 },
    journey: { useMaxWidth: false, width: 116, leftMargin: 105, taskMargin: 18, diagramMarginX: 32 },
    xyChart: { useMaxWidth: false, width: 520, height: 320 },
    // 间距从圆心开始计算。由渲染器定位标签，不能用 CSS 覆盖它的坐标变换。
    quadrantChart: { pointRadius: 5, pointTextPadding: 10, pointLabelFontSize: 13 },
    gitGraph: { useMaxWidth: false, rotateCommitLabel: false },
    radar: { useMaxWidth: false, width: 412, height: 412, marginLeft: 72, marginRight: 72 },
    kanban: { useMaxWidth: false, sectionWidth: 168 },
    // 下载的 SVG 不会携带页面样式。为单系列和柱线组合保留独立配色，正文仍随色盘变化。
    themeCSS: `
      .bar-plot-0:is(:only-child, :has(+ .line-plot-1:last-child)) rect { fill: var(--diagram-bar, #87afe0); }
      .line-plot-0:only-child path, .bar-plot-0 + .line-plot-1:last-child path { stroke: var(--diagram-accent, #167161); stroke-width: 3; }
      .radarGraticule { fill: none; stroke: #94a3b8; }
      .radarTitle, .radarAxisLabel, .radarLegendText { fill: var(--diagram-ink, #334867); }
    `,
    themeVariables: {
      darkMode: dark,
      fontSize: '15px',
      primaryColor: dark ? '#20344b' : '#edf4fe',
      primaryTextColor: dark ? '#e1ebfa' : '#20364f',
      primaryBorderColor: dark ? '#6890ba' : '#8fafd6',
      lineColor: dark ? '#99aec7' : '#647890',
      secondaryColor: dark ? '#153c3d' : '#e3f5ef',
      tertiaryColor: dark ? '#34334a' : '#f1f3f8',
      background: dark ? '#111722' : '#ffffff',
      edgeLabelBackground: dark ? '#111722' : '#ffffff',
      actorTextColor: dark ? '#e4ebf6' : '#192941',
      signalTextColor: dark ? '#e4ebf6' : '#192941',
      commitLabelFontSize: '14px',
      gitBranchLabel0: dark ? '#fff' : '#152738',
      gitBranchLabel1: dark ? '#fff' : '#152738',
      pieStrokeColor: dark ? '#111722' : '#fff',
      pieOuterStrokeWidth: '0px',
      pie1: dark ? '#356aaa' : '#85b6fa',
      pie2: dark ? '#16756b' : '#68cbbc',
      pie3: dark ? '#83532f' : '#ffbc79',
      // base 主题自动推算的深色色阶接近纯黑，导出后会丢失雷达图的系列区分。
      cScale0: '#4388e7',
      cScale1: '#19a58e',
      cScale2: '#e49539',
      cScale3: '#ce6592',
    },
  }
}

// Mermaid.initialize 修改全局配置，把初始化和绘制排在一起，单张图出错不阻塞后续任务。
let renderQueue = Promise.resolve()
let renderId = 0

export async function renderVipMermaidSvg(
  code: string,
  theme: VipMermaidTheme,
  isStale?: () => boolean,
): Promise<string> {
  const run = renderQueue.then(async () => {
    if (isStale?.())
      return ''
    const { default: mermaid } = await import('mermaid')
    if (isStale?.())
      return ''
    mermaid.initialize(createVipMermaidConfig(theme))
    const { svg } = await mermaid.render(`vip-mermaid-${++renderId}`, code)
    return svg
  })
  renderQueue = run.then(() => undefined, () => undefined)
  return await run
}
