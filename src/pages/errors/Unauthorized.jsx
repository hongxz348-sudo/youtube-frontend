import { ArrowLeft, LogIn, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Unauthorized() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-base px-4 py-10 text-ink">
      <section className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-line bg-surface shadow-sm">
          <ShieldAlert
            className="h-10 w-10 text-[#204BFE]"
            aria-hidden="true"
          />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#204BFE]">
          Error 403
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          You don't have access
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-soft! sm:text-base">
          This page is restricted to authorized users. Sign in with an account
          that has permission, or return to the home page.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button 
            asChild 
            size="lg" 
            className="rounded-lg"
            variant="chipActive"
        >
            <Link to="/login">
              <LogIn aria-hidden="true" />
              Sign in
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-lg"
          >
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              Back to home
            </Link>
          </Button>
        </div>

        <div className="mt-10 border-t border-line pt-5">
          <Link
            to="/"
            className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
          >
            Stream<span className="text-[#204BFE]">Hub</span>
          </Link>
        </div>
      </section>
    </main>
  );
}