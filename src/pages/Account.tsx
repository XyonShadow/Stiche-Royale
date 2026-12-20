import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { usePageTitle } from "../hooks/usePageTitle";
import PageHero from "../components/PageHero";

type Mode = "signin" | "register";

export default function Account() {
  usePageTitle("Account");
  const [mode, setMode] = useState<Mode>("signin");
  const [submitted, setSubmitted] = useState(false);

  // There is no account backend yet, so the form never stores a password.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero eyebrow="Account" title={mode === "signin" ? "Welcome back" : "Create an account"} crumbs={[{ label: "Account" }]} />

      <div className="mx-auto max-w-md px-6 py-16">
        <div className="mb-8 grid grid-cols-2 border border-ink/20" role="tablist">
          {(["signin", "register"] as const).map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                setMode(m);
                setSubmitted(false);
              }}
              className={clsx(
                "py-3 text-[12px] uppercase tracking-widest2 transition-colors",
                mode === m ? "bg-royal text-cream" : "text-ink/70 hover:text-royal",
              )}
            >
              {m === "signin" ? "Sign in" : "Register"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === "register" && (
            <div>
              <label htmlFor="a-name" className="field-label">Full name</label>
              <input id="a-name" required autoComplete="name" className="field" />
            </div>
          )}
          <div>
            <label htmlFor="a-email" className="field-label">Email</label>
            <input id="a-email" type="email" required autoComplete="email" className="field" />
          </div>
          <div>
            <label htmlFor="a-pass" className="field-label">Password</label>
            <input
              id="a-pass"
              type="password"
              required
              minLength={8}
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="field"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        {submitted && (
          <p role="status" className="mt-6 border border-royal/25 bg-lilac/50 p-4 text-[14px] leading-relaxed text-ink/75">
            Customer accounts are launching soon, so nothing has been saved. You can already{" "}
            <Link to="/shop/new" className="text-royal underline underline-offset-4">shop</Link> and check out as a guest.
            Your bag and wishlist are kept on this device.
          </p>
        )}
      </div>
    </>
  );
}
