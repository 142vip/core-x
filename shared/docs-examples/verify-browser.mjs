import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, resolve, sep } from 'node:path'
import process from 'node:process'
import { after, before, test } from 'node:test'

// 浏览器测试独立于构建。复用本机 Chrome 和测试环境的 playwright-core，不下载浏览器。
const { chromium } = createRequire(resolve('package.json'))('playwright-core')
const vite = basename(process.cwd()) === 'vitepress-demo'
const dist = resolve(vite ? 'dist' : 'docs/.vuepress/dist')
const origin = 'https://demo.test'
const examples = '/example/mermaid-examples.html'
const figures = '.vip-mermaid__content > svg'
const errors = []
let browser

before(async () => {
  assert.ok(existsSync(resolve(dist, 'index.html')), '请先构建 Demo')
  browser = await chromium.launch({ channel: 'chrome' })
})

after(async () => {
  await browser?.close()
  assert.deepEqual(errors, [])
})

async function visit(t, path, mobile = false) {
  const page = await browser.newPage({
    viewport: mobile ? { width: 320, height: 640 } : { width: 1280, height: 800 },
    hasTouch: mobile,
    colorScheme: mobile ? 'dark' : 'light',
    reducedMotion: 'reduce',
  })
  t.after(async () => {
    await page.close()
  })
  page.setDefaultTimeout(10000)
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error')
      errors.push(message.text())
  })
  // 只允许读取当前 Demo 产物。兼容部署在 /core-x/ 子路径下的站点。
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) {
      await route.fulfill({ body: '' })
      return
    }
    const file = resolve(dist, `.${decodeURIComponent(url.pathname).replace(/^\/core-x\//, '/')}`)
    assert.ok(file.startsWith(dist + sep))
    await route.fulfill({ path: existsSync(file) ? file : `${file}.html` })
  })
  await page.goto(origin + path)
  return page
}

function button(root, name) {
  return root.getByRole('button', { name, exact: true })
}

test('首页按钮：按整项换行，放宽后恢复单行', async (t) => {
  const page = await visit(t, '/index.html', true)
  const actions = page.locator(vite ? '.VPHero .actions .VPButton' : '.vp-hero-actions .vp-hero-action')
  await actions.nth(2).waitFor()
  for (const width of [320, 375, 430, 768, 960, 1280]) {
    await page.setViewportSize({ width, height: 800 })
    const boxes = await actions.evaluateAll(links => links.map((link) => {
      const { top, height, left, right } = link.getBoundingClientRect()
      return { top: Math.round(top), height, left, right, overflow: link.scrollWidth > link.clientWidth }
    }))
    assert.equal(boxes.length, 3)
    for (const box of boxes) {
      assert.ok(box.left >= 0 && box.right <= width && !box.overflow, `${width}px：按钮超出可用宽度`)
      assert.equal(box.height, boxes[0].height, `${width}px：标题被挤成多行`)
    }
    const rows = new Set(boxes.map(box => box.top))
    if (width <= 375)
      assert.equal(rows.size, 2, `${width}px：三个按钮应分两行`)
    if (width >= 768)
      assert.equal(rows.size, 1, `${width}px：三个按钮应在同一行`)
  }
})

test('首页 Logo：悬停时加大倾角，减少动态效果时保持静止', async (t) => {
  const page = await visit(t, '/index.html')
  const logo = page.locator(vite ? '.VPNavBarTitle .logo' : '.vp-navbar .vp-nav-logo').first()
  await logo.hover()
  const still = await logo.evaluate(el => getComputedStyle(el).transform)
  assert.equal(still, 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.waitForFunction((selector) => {
    const matrix = new DOMMatrix(getComputedStyle(document.querySelector(selector)).transform)
    return Math.abs(Math.atan2(matrix.b, matrix.a) * 180 / Math.PI + 8) < 0.1
  }, vite ? '.VPNavBarTitle .logo' : '.vp-navbar .vp-nav-logo')
})

test('手机导航：逐级展开，收起时跳过隐藏链接，选中页面后关闭', async (t) => {
  const page = await visit(t, '/index.html', true)
  const trigger = page.locator(vite ? '.VPNavBarHamburger' : '.vp-toggle-navbar-button')
  const screen = page.locator(vite ? '.VPNavScreen' : '.vp-nav-screen')
  await trigger.click()
  const group = button(screen, vite ? '通用功能' : '指南')
  const child = button(screen, vite ? '正文排版' : '主题功能')
  await group.click()
  await child.click()
  const link = screen.getByRole('link', { name: vite ? '表格与代码块' : '侧边栏', exact: true })
  await link.waitFor()
  await group.click()
  const hidden = await screen.locator('.vip-nav-screen-menu-collapse[inert] a').count()
  assert.ok(hidden > 0)
  await group.click()
  await link.click()
  await screen.waitFor({ state: 'hidden' })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert.equal(overflow, 0)
})

if (vite) {
  test('手机文档：浮动目录、侧栏与顶部导航互不遮挡，翻页链接并排', async (t) => {
    const page = await visit(t, '/guide/theme.html', true)
    const dock = page.locator('.VPLocalNav')
    const menu = button(dock, '菜单')
    const outline = button(dock, '目录')
    const sidebar = page.locator('.VPSidebar.open')
    const header = page.locator('.VPNav')
    const topMenu = page.locator('.VPNavBarHamburger')

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    const left = await menu.boundingBox()
    const right = await outline.boundingBox()
    assert.ok(left.x < right.x && left.y === right.y && left.y > 480)
    await page.locator('.vip-back-top').waitFor()
    const appearance = await page.locator('.vip-appearance').boundingBox()
    const backTop = await page.locator('.vip-back-top').boundingBox()
    assert.equal(left.y, appearance.y)
    assert.equal(left.y, backTop.y)
    assert.ok(right.x + right.width < appearance.x && appearance.x < backTop.x)
    const prev = await page.locator('.pager-link.prev').boundingBox()
    const next = await page.locator('.pager-link.next').boundingBox()
    assert.ok(prev.y === next.y && prev.x + prev.width < next.x)
    assert.ok(prev.y + prev.height <= left.y)

    await outline.click()
    const panel = page.locator('.VPLocalNavOutlineDropdown .items')
    const bounds = await panel.boundingBox()
    assert.ok(bounds.y > 0 && bounds.y + bounds.height <= right.y)
    await panel.getByRole('link', { name: '修改主题色' }).click()
    await panel.waitFor({ state: 'hidden' })
    await page.waitForFunction(() => decodeURIComponent(location.hash) === '#修改主题色')

    await menu.click()
    await sidebar.waitFor()
    await dock.waitFor({ state: 'hidden' })
    const bar = await header.boundingBox()
    const drawer = await sidebar.boundingBox()
    const radius = await sidebar.evaluate(el => getComputedStyle(el).borderRadius)
    assert.equal(radius, '0px')
    assert.ok(bar.y === 0 && drawer.y >= bar.height)
    await topMenu.click()
    await sidebar.waitFor({ state: 'hidden' })
    await page.locator('.VPNavScreen').waitFor()
    await topMenu.click()
    await menu.click()
    await sidebar.waitFor()
    await page.setViewportSize({ width: 1024, height: 720 })
    await page.locator('.VPBackdrop').waitFor({ state: 'hidden' })
    await page.waitForFunction(() => document.body.style.overflow !== 'hidden')
  })

  test('第一篇文章：手机端只有下一篇时占满整行', async (t) => {
    const page = await visit(t, '/guide/start.html', true)
    const pager = page.locator('.VPDocFooter .prev-next')
    const width = await pager.evaluate(el => el.clientWidth)
    const next = await pager.locator('.pager-link.next').boundingBox()
    assert.equal(next.width, width)
  })

  test('品牌页脚：明暗入口只有一个，底色随页面同步，刷新保留选择', async (t) => {
    const page = await visit(t, '/vip/footer.html')
    const count = await page.locator('.VPSwitchAppearance, .vip-appearance').count()
    assert.equal(count, 1)
    const surface = page.locator('.global-footer__surface')
    const light = await surface.evaluate(el => getComputedStyle(el).backgroundColor)
    await page.locator('.vip-appearance').click()
    await page.waitForSelector('html.dark')
    const dark = await surface.evaluate(el => getComputedStyle(el).backgroundColor)
    assert.notEqual(light, dark)
    await page.reload()
    await page.waitForSelector('html.dark')
    await page.setViewportSize({ width: 320, height: 640 })
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.locator('.vip-back-top').waitFor()
    const links = await page.locator('.vip-footer-links a').last().boundingBox()
    const toggle = await page.locator('.vip-appearance').boundingBox()
    assert.ok(links.y + links.height <= toggle.y, '浮动按钮不能遮挡页脚链接')
  })
}

test('明暗按钮：连续切换后不残留上一轮快照的裁剪动画', async (t) => {
  const page = await visit(t, '/index.html')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const toggle = page.locator(vite ? '.vip-appearance' : '.vip-floating-dock-theme').first()
  for (const mode of ['dark', 'light']) {
    await toggle.click()
    await page.waitForFunction(target => document.documentElement.dataset.vipAppearance === target, mode)
    await page.waitForFunction(() => !document.documentElement.hasAttribute('data-vip-appearance'))
    const state = await page.evaluate(() => ({
      dark: document.documentElement.matches('.dark, [data-theme="dark"]'),
      snapshots: document.getAnimations().filter(animation => animation.effect?.pseudoElement?.startsWith('::view-transition')).length,
    }))
    assert.equal(state.dark, mode === 'dark')
    assert.equal(state.snapshots, 0)
  }
})

test('联系作者：两张二维码随主题切换，中心图标保持原色', async (t) => {
  const page = await visit(t, vite ? '/vip/community.html' : '/vip/index.html')
  const codes = page.locator('.vip-contact-qr:visible')
  await codes.first().waitFor()
  assert.equal(await codes.count(), 2)
  for (const code of await codes.all()) {
    await code.scrollIntoViewIfNeeded()
    await code.locator('img').evaluate(async img => await img.decode())
  }
  for (const blend of ['multiply', 'screen']) {
    if (blend === 'screen')
      await page.locator(vite ? '.vip-appearance' : '.vip-floating-dock-theme').first().click()
    await page.waitForFunction(mode => getComputedStyle(document.querySelector('.vip-contact-qr__image')).mixBlendMode === mode, blend)
    for (const code of await codes.all()) {
      const logo = code.locator('.vip-contact-qr__logo')
      assert.equal(await logo.evaluate(el => getComputedStyle(el).filter), 'none')
      assert.notEqual(await logo.evaluate(el => getComputedStyle(el).backgroundImage), 'none')
    }
  }
})

const tablePage = vite ? '/example/markdown.html' : '/guide/markdown/tables.html'

test('表内搜索默认关闭，开启后只筛选当前表，清空或关闭时恢复全部行', async (t) => {
  const page = await visit(t, tablePage)
  const toggle = page.getByRole('checkbox', { name: '表内搜索' })
  const input = page.getByRole('searchbox', { name: '筛选文档发布记录' })
  const rows = page.getByRole('table', { name: '文档发布记录' }).locator('tbody tr')
  assert.equal(await input.count(), 0)
  const total = await rows.count()
  await toggle.check()
  await input.fill(' PNPM ')
  await rows.getByText('指南', { exact: true }).waitFor()
  assert.equal(await rows.count(), 1)
  await input.press('Escape')
  assert.equal(await rows.count(), total)
  await input.fill('暂无匹配项')
  await rows.getByText('未找到匹配的数据').waitFor()
  await toggle.uncheck()
  assert.equal(await rows.count(), total)
})

test('表格：按数字排序、恢复原顺序，修改密度和对齐，切换空数据', async (t) => {
  const page = await visit(t, tablePage)
  const table = page.getByRole('table', { name: '文档发布记录' })
  const sort = button(table, '按文章数排序')
  const articles = table.locator('tbody td:nth-child(2)')
  const original = await articles.allTextContents()
  for (const expected of [['3', '7', '9', '10', '12', '16', '28', '待统计'], ['28', '16', '12', '10', '9', '7', '3', '待统计'], original]) {
    await sort.press('Enter')
    const values = await articles.allTextContents()
    assert.deepEqual(values, expected)
  }
  for (const [label, value] of [['行距', '紧凑'], ['对齐', '居中']]) {
    await page.getByRole('combobox', { name: label }).click()
    await page.getByRole('option', { name: value }).click()
  }
  await page.getByRole('checkbox', { name: '边框' }).check()
  const styles = await table.locator('tbody tr').first().evaluate((row) => {
    const [first, second] = Array.from(row.cells, el => getComputedStyle(el))
    return [first.textAlign, second.textAlign, second.borderLeftWidth, first.paddingTop]
  })
  assert.deepEqual(styles, ['center', 'right', '1px', '7px'])
  await page.getByRole('checkbox', { name: '空数据' }).check()
  await table.getByText('本期没有发布记录').waitFor()
})

test('窄屏表格：同时滚动两轴，表头和首列不动，打印时展开全部数据', async (t) => {
  const page = await visit(t, tablePage, true)
  const table = page.getByRole('table', { name: '文档发布记录' })
  const box = table.locator('..')
  const result = await box.evaluate((el) => {
    el.scrollTo(120, 60)
    const corner = el.getBoundingClientRect()
    const header = el.querySelector('thead th').getBoundingClientRect()
    const first = el.querySelector('tbody td').getBoundingClientRect()
    return el.scrollTop > 0 && el.scrollLeft > 0 && document.documentElement.scrollWidth === window.innerWidth
      && Math.abs(header.top - corner.top) <= 1 && Math.abs(header.left - corner.left) <= 1
      && Math.abs(first.left - corner.left) <= 1
  })
  assert.ok(result)
  await page.emulateMedia({ media: 'print' })
  const expanded = await box.evaluate(el => el.clientHeight >= el.scrollHeight && getComputedStyle(el.querySelector('th')).position !== 'sticky')
  assert.ok(expanded)
})

test('窄屏代码组：选中线贴合文字，减少动态时直接切换', async (t) => {
  const page = await visit(t, vite ? '/example/markdown.html' : '/example/code-tabs.html', true)
  const group = page.locator(vite ? '.vp-code-group' : '.vp-code-tabs').first()
  const tabs = group.locator(vite ? '.tabs label' : '.vp-code-tab-nav')
  await tabs.nth(1).click()
  const pre = group.locator('.active pre')
  await pre.waitFor()
  const line = await tabs.nth(1).evaluate((el) => {
    const style = getComputedStyle(el, '::after')
    const label = document.createRange()
    label.selectNodeContents(el)
    return { motion: style.animationName, width: Number.parseFloat(style.width), text: label.getBoundingClientRect().width }
  })
  assert.ok(Math.abs(line.width - line.text) < 1)
  assert.equal(line.motion, 'none')
  assert.equal(await pre.locator('code').evaluate(el => getComputedStyle(el).animationName), 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await tabs.first().click()
  assert.equal(await tabs.first().evaluate(el => getComputedStyle(el, '::after').animationName), 'vip-tab-slide')
  assert.equal(await pre.locator('code').evaluate(el => getComputedStyle(el).animationName), 'vip-code-enter')
})

test('普通围栏：复制按钮只占首行，横向滚动保留原生行程', async (t) => {
  const page = await visit(t, vite ? '/example/markdown.html' : '/example/code-tabs.html')
  const pre = page.locator('div[class*="language-"]:not(.vp-code-group *, .vp-code-tab *, .code-block-with-title *) > pre:visible').first()
  // 用同一段代码复现首行较短、第二行刚好放得下的情况，不依赖测试机的字体。
  const extra = await pre.evaluate((el) => {
    const code = el.querySelector('code')
    const lines = ['npx changelog -h', 'npx changelog --from v1.0.0 --to v1.1.0 --output CHANGELOG.md --dry-run'].map((text) => {
      const span = document.createElement('span')
      span.className = 'line'
      span.textContent = text
      return span
    })
    code.replaceChildren(lines[0], '\n', lines[1])
    const right = lines[1].getBoundingClientRect().right - el.getBoundingClientRect().left
    el.style.maxWidth = 'none'
    el.style.width = `${Math.ceil(right) + 20}px`
    return el.scrollWidth - el.clientWidth
  })
  assert.equal(extra, 0)
  const travel = await pre.evaluate((el) => {
    el.style.width = '320px'
    const max = el.scrollWidth - el.clientWidth
    const points = [0, 12, Math.round(max / 2), max]
    const offsets = points.map((x) => {
      el.scrollLeft = x
      return el.scrollLeft
    })
    return { max, points, offsets, animation: getComputedStyle(el).animationName }
  })
  assert.ok(travel.max > 24)
  assert.deepEqual(travel.offsets, travel.points)
  assert.equal(travel.animation, 'none')
})

async function preview(page, chart, escape) {
  const view = chart.locator('.vip-diagram-view')
  const open = button(chart, '全屏查看')
  await open.scrollIntoViewIfNeeded()
  const before = await view.evaluate(el => [window.scrollY, el.firstElementChild.style.transform])
  await open.click()
  const dialog = chart.locator('dialog[open]')
  await dialog.locator(figures).waitFor()
  const bounds = await dialog.boundingBox()
  assert.deepEqual(bounds, { x: 0, y: 0, ...page.viewportSize() })
  const fits = await dialog.evaluate((el) => {
    const tools = el.querySelector('.vip-diagram-tools').getBoundingClientRect()
    const canvas = el.querySelector('.vip-diagram-view').getBoundingClientRect()
    const svg = el.querySelector('.vip-mermaid__content > svg').getBoundingClientRect()
    return tools.bottom <= canvas.top + 1 && svg.width > 0 && svg.height > 0
      && svg.left >= canvas.left && svg.right <= canvas.right && svg.top >= canvas.top && svg.bottom <= canvas.bottom
  })
  assert.ok(fits, '全屏图表应完整显示在工具栏下方')
  await button(dialog, '放大').click()
  await page.keyboard.press('ArrowDown')
  if (escape)
    await page.keyboard.press('Escape')
  else
    await button(dialog, '退出全屏').click()
  await open.waitFor()
  const after = await view.evaluate(el => [window.scrollY, el.firstElementChild.style.transform])
  assert.deepEqual(after, before)
  const focused = await open.evaluate(el => el === document.activeElement)
  assert.ok(focused)
}

test('从菜单进入图表页：保留同一份文档，反复预览不同图表', async (t) => {
  const page = await visit(t, vite ? '/example/markdown.html' : '/guide/configuration.html')
  const menu = page.locator('.vip-nav-dropdown').nth(vite ? 0 : 1)
  await menu.locator('button').first().click()
  if (vite)
    await button(menu, '正文排版').click()
  const documentHandle = await page.evaluateHandle(() => document)
  await menu.getByRole('link', { name: 'Mermaid 图表示例' }).click()
  await page.locator(figures).nth(16).waitFor()
  const sameDocument = await documentHandle.evaluate(el => el === document)
  assert.ok(sameDocument, '只验证站内跳转，不允许整页刷新掩盖挂载错误')
  const charts = page.locator('.vip-mermaid')
  await button(charts.nth(3), '放大').click()
  for (const index of [3, 0, 3, 16])
    await preview(page, charts.nth(index), index === 3)
})

test('多级导航：键盘回退、同级互斥、短屏原地展开', async (t) => {
  const page = await visit(t, examples)
  await page.locator(figures).first().waitFor()
  const menu = page.locator('.vip-nav-dropdown').first()
  const trigger = menu.locator('button').first()
  const branches = menu.locator('.vip-branch-toggle')
  await trigger.click()
  await branches.first().press('ArrowRight')
  const sub = menu.locator('.vip-submenu:visible')
  const entered = await sub.evaluate(el => el.contains(document.activeElement))
  assert.ok(entered)
  await page.keyboard.press('Escape')
  const closedCount = await sub.count()
  assert.equal(closedCount, 0)
  await branches.first().click()
  await branches.last().click()
  const openCount = await sub.count()
  const expanded = await branches.first().getAttribute('aria-expanded')
  assert.equal(openCount, 1)
  assert.equal(expanded, 'false')
  await page.setViewportSize({ width: 800, height: 430 })
  await menu.locator('.vip-menu-panel.is-inline').waitFor()
  const box = await menu.locator('.vip-menu-panel').boundingBox()
  assert.ok(box.x >= 0 && box.x + box.width <= 800 && box.y + box.height <= 430)
  await page.mouse.click(10, 400)
  const active = await trigger.getAttribute('aria-expanded')
  assert.equal(active, 'false')
})

test('色盘和明暗模式：切换后图形换色，正文比例不变', async (t) => {
  const page = await visit(t, examples)
  await page.locator(figures).nth(16).waitFor()
  const chart = page.locator('.vip-mermaid').nth(3)
  await button(chart, '放大').click()
  const scale = await button(chart, '还原').textContent()
  const root = chart.locator('.section-root .label-container')
  const fill = await root.evaluate(el => getComputedStyle(el).fill)
  if (vite)
    await page.locator('.vip-palette-trigger').click()
  else
    await page.locator('.vp-appearance-button').first().hover()
  await page.locator(vite ? 'button[data-vip-color]' : '.vp-theme-color-picker .theme-color').nth(1).click()
  await page.waitForFunction(color => getComputedStyle(document.querySelector('.vip-mindmap .section-root .label-container')).fill !== color, fill)
  await page.mouse.click(10, 400)
  const svgId = await chart.locator(figures).getAttribute('id')
  await page.locator(vite ? '.vip-appearance' : '.vip-floating-dock-theme').first().click()
  await page.waitForFunction(id => document.querySelector('.vip-mindmap')?.id !== id, svgId)
  const theme = await chart.getAttribute('data-diagram-theme')
  const current = await button(chart, '还原').textContent()
  assert.equal(theme, 'dark')
  assert.equal(current, scale)
  await preview(page, chart, true)
})

test('直接访问：17 张图逐一全屏，检查右上角工具栏和打印稿', async (t) => {
  const page = await visit(t, examples)
  await page.locator(figures).nth(16).waitFor()
  const charts = page.locator('.vip-mermaid')
  const count = await charts.count()
  assert.equal(count, 17)
  for (const [index, dimension] of [[13, 'width'], [15, 'height']]) {
    const bars = charts.nth(index).locator('[class^="bar-plot-"] rect')
    const sizes = await bars.evaluateAll((items, dimension) => items.map(el => el[dimension].baseVal.value), dimension)
    assert.ok(sizes.length > 0 && sizes.every(size => size > 0 && size <= 32))
  }
  for (const chart of await charts.all()) {
    const aligned = await chart.evaluate((el) => {
      const button = el.querySelector('.vip-diagram-tools button:last-child').getBoundingClientRect()
      const view = el.querySelector('.vip-diagram-view').getBoundingClientRect()
      return Math.abs(view.right - button.right) < 2 && button.bottom <= view.top
    })
    assert.ok(aligned, '工具栏应位于图表右上角')
    await preview(page, chart, true)
  }
  await page.emulateMedia({ media: 'print' })
  const tools = await page.locator('.vip-diagram-tools:visible').count()
  const printed = await page.locator(`${figures}:visible`).count()
  assert.equal(tools, 0)
  assert.equal(printed, count)
})

test('窄屏深色：旋转设备、触摸缩放、还原并导出完整思维导图', async (t) => {
  const page = await visit(t, examples, true)
  await page.locator(figures).nth(16).waitFor()
  const fits = await page.evaluate(() => document.documentElement.scrollWidth === window.innerWidth)
  assert.ok(fits)
  const chart = page.locator('.vip-mermaid').nth(3)
  await button(chart, '全屏查看').tap()
  const ratio = button(chart, '还原')
  const start = await ratio.textContent()
  // Playwright 的 tap 只产生单点事件。由 Chrome 分发双指手势，同时检验指针捕获和松手后的平移。
  const client = await page.context().newCDPSession(page)
  async function touch(type, points = []) {
    const touchPoints = points.map(([x, y], id) => ({ x, y, id }))
    await client.send('Input.dispatchTouchEvent', { type, touchPoints })
  }
  await touch('touchStart', [[120, 260], [200, 300]])
  for (let i = 1; i <= 8; i++)
    await touch('touchMove', [[120 - i * 10, 260 - i * 9], [200 + i * 10, 300 + i * 9]])
  await touch('touchEnd')
  const enlarged = await ratio.textContent()
  assert.ok(Number.parseInt(enlarged) > Number.parseInt(start))
  const content = chart.locator('.vip-mermaid__content')
  const before = await content.evaluate(el => el.style.transform)
  await touch('touchStart', [[160, 310]])
  await touch('touchMove', [[125, 168]])
  await touch('touchEnd')
  const after = await content.evaluate(el => el.style.transform)
  assert.notEqual(after, before)
  await ratio.tap()
  const reset = await ratio.textContent()
  assert.equal(reset, start)
  await page.setViewportSize({ width: 640, height: 320 })
  await page.waitForFunction(() => {
    const el = document.querySelector('dialog[open] .vip-mindmap')
    return el && el.getBoundingClientRect().bottom <= window.innerHeight
  })
  const pending = page.waitForEvent('download')
  await button(chart, '下载 SVG').tap()
  const download = await pending
  const file = await download.path()
  const svg = readFileSync(file, 'utf8')
  assert.match(svg, /文档站上线/)
  assert.match(svg, /核对首页版本/)
  await button(chart, '退出全屏').tap()
  await button(chart, '全屏查看').waitFor()
})

test('折叠区内更换图源：错误只影响当前图，修正后可再次全屏', async (t) => {
  const page = await visit(t, vite ? '/example/mermaid.html' : '/guide/markdown/math-chart.html')
  const details = page.locator('details').filter({ hasText: '试一下' }).last()
  await details.locator('summary').click()
  const chart = details.locator('.vip-mermaid')
  await chart.locator(figures).waitFor()
  const count = await page.locator(figures).count()
  for (const name of ['纵向', '缺少右括号', '横向']) {
    await details.getByRole('combobox').click()
    await details.getByRole('option', { name }).click()
    if (name === '缺少右括号') {
      await chart.getByText('图表未能显示，请检查源码').waitFor()
      const remaining = await page.locator(figures).count()
      assert.equal(remaining, count - 1)
    }
    else {
      const vertical = name === '纵向'
      await page.waitForFunction((vertical) => {
        const svg = document.querySelector('details[open] .vip-mermaid__content > svg')
        return svg && (svg.viewBox.baseVal.height > svg.viewBox.baseVal.width) === vertical
      }, vertical)
      await preview(page, chart, false)
    }
  }
})
