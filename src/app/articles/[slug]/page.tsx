import 'highlight.js/styles/github-dark.css'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Article, ArticleProp } from '@/src/types/article'
import type { Metadata } from 'next'
import PublicationDate from '@/src/app/components/publication-date'
import ReturnHomeButton from '@/src/app/components/return-home-button'
import ReturnTopButton from '@/src/app/components/return-top-button'
import { getArticles, getArticleBySlug } from '@/src/lib/newt'
import classes from '@/src/styles/article.module.scss'

// ISR
export const revalidate = 60
const ogAltImageUrl = '/og-alt.png'

/**
 * 投稿詳細取得メソッドのwrapper関数
 * @param slug
 * @returns article 投稿詳細
 */
async function getArticle(slug: string) {
  const article = await getArticleBySlug(slug)
  return article
}

/**
 * metaタグの動的生成
 * @param slug
 * @returns
 */
export async function generateMetadata({
  params,
}: {
  params: Article
}): Promise<Metadata> {
  const article = await getArticle(params.slug)
  return {
    title: article?.title ? article.title : 'Not Found',
    description: article?.description
      ? article.description
      : '9wandinavian blog article.',
    openGraph: {
      title: article?.title ? article.title : 'Not Found',
      description: article?.description
        ? article.description
        : '9wandinavian blog article.',
      images: [
        {
          url: article?.thumbnail?.src
            ? `/${article?.thumbnail?.src}`
            : '/default-thumbnail.png',
          width: 800,
          height: 600,
        },
        {
          url: article?.thumbnail?.src
            ? `/${article?.thumbnail?.src}`
            : ogAltImageUrl,
          width: 1800,
          height: 1600,
          alt: 'ogp画像',
        },
      ],
      type: 'article',
    },
    twitter: {
      title: article?.title ? article.title : 'Not Found',
      description: article?.description
        ? article.description
        : '9wandinavian blog article.',
      images: [
        {
          url: article?.thumbnail?.src
            ? `/${article?.thumbnail?.src}`
            : '/default-thumbnail.png',
          width: 800,
          height: 600,
        },
        {
          url: article?.thumbnail?.src
            ? `/${article?.thumbnail?.src}`
            : ogAltImageUrl,
          width: 1800,
          height: 1600,
          alt: 'ogp画像',
        },
      ],
    },
  }
}

/**
 * ビルド時にルートを静的生成
 * @returns slug パスリスト
 */
export async function generateStaticParams() {
  const articles: Article[] = await getArticles()
  return articles.map((article) => ({
    slug: article.slug.toString(),
  }))
}

export default async function Article({ params }: ArticleProp) {
  const article = await getArticle(params.slug)
  if (!article) return notFound()
  return (
    <article className="mx-auto w-full max-w-[800px] py-6 md:py-16">
      {/* サムネイル〜記事タイトル */}
      <header>
        <figure>
          <Image
            src={
              article.thumbnail?.src
                ? article.thumbnail.src
                : '/default-thumbnail.png'
            }
            width={article.thumbnail?.width ? article.thumbnail.width : '640'}
            height={
              article.thumbnail?.height ? article.thumbnail.height : '425'
            }
            alt={
              article.thumbnail?.fileName
                ? article.thumbnail?.fileName
                : 'デフォルトのサムネイル画像'
            }
            className={classes.thumbnail}
          />
        </figure>

        {/* 更新日関連情報 */}
        <PublicationDate date={article._sys} />

        {/* 記事タイトル */}
        <h1 className={classes.title}>{article.title}</h1>
      </header>

      {/* 記事本文 */}
      <main
        className={`${classes.content}`}
        dangerouslySetInnerHTML={{ __html: article.markdown }}
      />

      {/* HOMEへ戻るボタン */}
      <footer className="mt-11 flex justify-center md:mt-20">
        <ReturnHomeButton />
      </footer>

      {/* ページTOPへ戻るボタン */}
      <ReturnTopButton />
    </article>
  )
}
