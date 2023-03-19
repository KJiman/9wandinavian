import { format } from 'date-fns'
import type { Sys } from '@/src/types/article'
import classes from '@/src/styles/article.module.scss'

export default function PublicationDate({ date }: { date: Sys }) {
  // 更新日表示判定メソッド
  const showUpdatedDate = () => {
    if (date.createdAt !== date.updatedAt) {
      return (
        <>
          {/* updatedAt */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 28 28"
            fill="currentColor"
            className="ml-5 h-6 w-6"
          >
            <path
              fillRule="evenodd"
              d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.992a.75.75 0 00.75-.75V4.356a.75.75 0 00-1.5 0v3.18l-1.9-1.9A9 9 0 003.306 9.67a.75.75 0 101.45.388zm15.408 3.352a.75.75 0 00-.919.53 7.5 7.5 0 01-12.548 3.364l-1.902-1.903h3.183a.75.75 0 000-1.5H2.984a.75.75 0 00-.75.75v4.992a.75.75 0 001.5 0v-3.18l1.9 1.9a9 9 0 0015.059-4.035.75.75 0 00-.53-.918z"
              clipRule="evenodd"
            />
          </svg>
          <span>{`${format(new Date(date.updatedAt), 'MMMd,yyyy')}`}</span>
        </>
      )
    }
  }
  return (
    <section className={classes.date}>
      {/* createdAt */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 28 28"
        strokeWidth="1.5"
        stroke="currentColor"
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span>{format(new Date(date.createdAt), 'MMMd,yyyy')}</span>

      {/* 更新されている場合に表示 */}
      {showUpdatedDate()}
    </section>
  )
}
