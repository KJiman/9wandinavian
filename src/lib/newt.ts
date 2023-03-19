import { createClient } from 'newt-client-js'
import type { Article } from '@/src/types/article'
import { highlighter } from '@/src/lib/highlighter'

const client = createClient({
  spaceUid: `${process.env.NEWT_SPACE_UID + ''}`,
  token: `${process.env.NEWT_CDN_API_TOKEN + ''}`,
  apiType: 'cdn',
})

/**
 * 投稿一覧の取得メソッド
 * @returns items 投稿一覧
 */
export const getArticles = async () => {
  const { items } = await client.getContents<Article>({
    appUid: `${process.env.NEWT_APP_UID}`,
    modelUid: `${process.env.NEWT_ARTICLE_MODEL_UID}`,
    query: {
      select: [
        '_id',
        '_sys',
        'title',
        'slug',
        'thumbnail',
        'description',
        'markdown',
      ],
    },
  })
  return items
}

/**
 * 投稿詳細の取得メソッド
 * @param slug
 * @returns article 投稿詳細
 */
export const getArticleBySlug = async (slug: string) => {
  const article = await client.getFirstContent<Article>({
    appUid: `${process.env.NEWT_APP_UID}`,
    modelUid: `${process.env.NEWT_ARTICLE_MODEL_UID}`,
    query: {
      slug,
      select: [
        '_id',
        '_sys',
        'title',
        'slug',
        'thumbnail',
        'markdown',
        'description',
      ],
    },
  })
  if (article) {
    return highlighter(article)
  }
}
