import { Suspense } from 'react'
import ArticleList from '@/src/app/components/article-list'
import Loader from '@/src/app/components/loader'

// ISR
export const revalidate = 60

export default async function Page() {
  return (
    <>
      <Suspense fallback={<Loader color="border-white-500" />}>
        {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
        {/* @ts-ignore */}
        <ArticleList />
      </Suspense>
    </>
  )
}
