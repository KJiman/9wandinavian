import Link from 'next/link'

export default function ReturnHomeButton() {
  return (
    <Link
      href="/"
      className="flex items-center justify-center px-2 py-1 text-xl duration-200 ease-out hover:text-gray-400"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="mr-2 h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75"
        />
      </svg>
      <span>HOME</span>
    </Link>
  )
}
