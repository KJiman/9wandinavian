import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 right-0 z-10 bg-transparent p-8">
      <Link
        href="/"
        title="to HOME page"
        className="text-3xl text-gray-200 duration-300 ease-out hover:text-gray-500  sm:text-4xl"
      >
        9wandinavian
      </Link>
    </header>
  )
}
