import { load } from 'cheerio'
import hljs from 'highlight.js'
import type { Article } from '@/src/types/article'

export const highlighter = (article: Article) => {
  if (article) {
    // markdown内のコードブロックをシンタックスハイライトするためにクラスを付与
    const $ = load(article.markdown)
    $('pre code').each((_, elm) => {
      const result = hljs.highlightAuto($(elm).text())
      $(elm).html(result.value)
      $(elm).addClass('hljs')
    })
    article.markdown = $.html()
    return article
  }
}
