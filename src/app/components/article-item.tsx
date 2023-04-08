import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'
import type { Article } from '@/src/types/article'

export default function ArticleItem({ article }: { article: Article }) {
  return (
    <li key={article._id} className="relative overflow-hidden rounded-lg">
      <Link href={`articles/${article.slug}`}>
        <figure className="relative aspect-[8/9] bg-cover  bg-center bg-no-repeat md:aspect-[8/11]">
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
                ? article.thumbnail.fileName
                : 'デフォルトのサムネイル画像'
            }
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <figcaption>
            <h1
              className="absolute top-0 left-0 block w-full px-7 pt-7 pb-0 text-2xl font-bold leading-tight
            text-shadow sm:text-xl md:px-6 md:pt-6 md:text-3xl"
            >
              {article.title}
            </h1>
          </figcaption>
          <span className="absolute bottom-6 right-6 drop-shadow-md text-shadow">
            {format(new Date(article._sys.createdAt), 'MMM d, yyyy')}
          </span>
        </figure>
      </Link>
    </li>
  )
}
