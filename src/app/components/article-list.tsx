import type { Article } from '@/src/types/article'
import ArticleItem from '@/src/app/components/article-item'
import { getArticles } from '@/src/lib/newt'

// ISR
export const revalidate = 60

export default async function ArticleList() {
  const articles: Article[] = await getArticles()
  return (
    <section className="py-6 md:py-20">
      {/* 記事一覧 */}
      <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
        {articles &&
          articles.map((article) => (
            <ArticleItem key={article._id} article={article} />
          ))}
      </ul>
    </section>
  )
}
