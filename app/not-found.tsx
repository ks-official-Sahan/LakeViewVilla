import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap sec">
      <p className="numeral text-8xl leading-none text-numeral">404</p>
      <h1 className="mt-4 text-[clamp(2rem,5vw,4rem)]">This page has sailed</h1>
      <p className="lede soft mt-6">The page you asked for does not exist or was moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-book">
          Go to the home page
        </Link>
        <Link href="/guides" className="btn">
          Read the guides
        </Link>
      </div>
    </section>
  );
}
