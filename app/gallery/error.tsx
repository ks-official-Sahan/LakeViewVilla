"use client"

import { useEffect } from "react"

export default function GalleryError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("Gallery error:", error)
  }, [error])

  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">The gallery did not load</h1>
      <p className="lede soft mt-6">Try again in a moment.</p>
      <button type="button" className="btn btn-book mt-8" onClick={() => reset()}>
        Try again
      </button>
    </section>
  )
}
