'use client'
import { useEffect, useState } from 'react'

let scroll = 0
let position = 0

export default function ReturnTopButton() {
  const [show, setShow] = useState(false)

  const returnTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    window.addEventListener('scroll', scrollWindow)
    return () => {
      window.removeEventListener('scroll', scrollWindow)
    }
  }, [])

  const scrollWindow = () => {
    const fromTop = 800

    scroll = window.scrollY
    if (scroll <= fromTop) {
      setShow(false)
      return
    }
    if (position < window.scrollY) {
      setShow(false)
    } else {
      setShow(true)
    }
    position = window.scrollY
  }

  const hideStyle = {
    opacity: 0,
    PointerEvents: 'none',
    transition: '0.5s',
  }

  const showStyle = {
    opacity: 1,
    transition: '0.5s',
  }

  const showFlag = show ? showStyle : hideStyle

  return (
    <button
      className="fixed right-8 bottom-8 h-9 w-9 rounded"
      style={showFlag}
      onClick={returnTop}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="#f28e1b"
        className="h-9 w-9"
      >
        <path
          fillRule="evenodd"
          d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm.53 5.47a.75.75 0 00-1.06 0l-3 3a.75.75 0 101.06 1.06l1.72-1.72v5.69a.75.75 0 001.5 0v-5.69l1.72 1.72a.75.75 0 101.06-1.06l-3-3z"
          clipRule="evenodd"
        />
      </svg>
    </button>
  )
}
