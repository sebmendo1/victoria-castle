import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-top column flex min-h-screen flex-col justify-center pb-8">
      <p className="section-label">404</p>
      <h1 className="mt-2 text-fg-primary">Page not found</h1>
      <p className="mt-2 text-fg-muted">
        That link doesn&apos;t go anywhere. Head back to the portfolio.
      </p>
      <Link href="/" className="underlined-link mt-6 w-fit text-fg-primary">
        Back home
      </Link>
    </main>
  );
}
