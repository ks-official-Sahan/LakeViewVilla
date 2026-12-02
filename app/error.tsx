"use client"

import { useEffect } from "react"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Something went wrong</h1>
      <p className="lede soft mt-6">Sorry. Try again, or message the family on WhatsApp.</p>
      <button type="button" className="btn btn-book mt-8" onClick={() => reset()}>
        Try again
      </button>
    </section>
  )
}
