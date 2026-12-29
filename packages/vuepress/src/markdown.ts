import type { MarkdownIt, StateCore, Token } from 'markdown-it'

/** 表格滚动容器类名（样式见 `styles/content.ts`） */
const TABLE_WRAPPER_CLASS = 'vip-table-wrapper'

/** 核心规则名，注册在 `inline` 之后，此时块级表格 token 已生成 */
const TABLE_WRAPPER_RULE = 'vip-table-wrapper'

/** 构造包裹层开 / 闭 token，保持块级语义与源码行号映射 */
function createWrapperTokens(state: StateCore, openToken: Token): [Token, Token] {
  const open = new state.Token('vip_table_open', 'div', 1)
  open.block = true
  open.map = openToken.map
  open.attrSet('class', TABLE_WRAPPER_CLASS)

  const close = new state.Token('vip_table_close', 'div', -1)
  close.block = true
  return [open, close]
}

/**
 * 在 token 列表中为每个表格套一层 `.vip-table-wrapper`。
 *
 * 表格本体保持原生 `display: table` 撑满容器，由外层容器承担圆角边框与窄屏横向滚动，
 * 避免 `table { display: block }` 时内容不足宽度导致右侧缺块、圆角边框与单元格错位。
 */
function wrapTables(tokens: Token[], state: StateCore): void {
  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]
    if (token.type === 'table_open') {
      let depth = 1
      let end = index + 1
      while (end < tokens.length && depth > 0) {
        if (tokens[end].type === 'table_open') {
          depth++
        }
        else if (tokens[end].type === 'table_close') {
          depth--
        }
        end++
      }
      if (depth !== 0) {
        continue
      }
      const [open, close] = createWrapperTokens(state, token)
      tokens.splice(index, 0, open)
      tokens.splice(end + 1, 0, close)
      index = end + 1
      continue
    }
    if (token.children != null && token.children.length > 0) {
      wrapTables(token.children, state)
    }
  }
}

/**
 * 为主题的 Markdown 实例注册增强规则。
 *
 * 当前只做表格包裹；后续 Markdown 层的 DOM 增强统一在这里追加。
 */
export function applyVipMarkdownEnhance(markdown: MarkdownIt): void {
  markdown.core.ruler.after('inline', TABLE_WRAPPER_RULE, (state) => {
    wrapTables(state.tokens, state)
  })
}
