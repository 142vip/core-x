import { PageEvent } from 'typedoc'

// 在写文件前处理模板差异，不修改依赖或手工修补生成文件。
export function load(app) {
  app.renderer.on(PageEvent.END, (page) => {
    if (page.filename.endsWith('.md')) {
      // @142vip/vitepress 用 %{…}% 标记属性，普通花括号会按正文输出。
      page.contents = page.contents.replace(/^(#+ .+) \{(#[^{}\s]+)\}$/gm, '$1 %{$2}%')
      return
    }

    // 自引用不必刷新页面。菜单脚本依赖 a[data-toggle]，保留链接并指向真实目录。
    page.contents = page.contents
      .replace(/<a href=""([^>]*)>([^<]*)<\/a>/g, '<span$1>$2</span>')
      .replace('href="#" class="tsd-widget menu"', 'href="#tsd-nav-container" class="tsd-widget menu"')
  })
}
