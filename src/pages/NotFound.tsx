import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-20 text-center">
      <span className="eyebrow justify-center">404</span>
      <h1 className="mt-5 font-display text-4xl text-ink sm:text-5xl">
        We couldn't find that page.
      </h1>
      <p className="mt-4 max-w-sm text-[15px] text-ink/60">
        The page you're looking for might have been moved, but there's more to discover. Let&rsquo;s get
        you back to the collection.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}
