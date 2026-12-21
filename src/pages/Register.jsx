import { useState } from "react";
import {
  Loader2,
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useAuth from "@/hooks/useAuth";
import { toast } from "@/components/ui/toast";
export default function Register() {
  const navigate = useNavigate();
  const { signUp, loading, error } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const toastId = toast.loading("Creating your account...");
    try {
      await signUp({ username: name, email, password });

      toast.success("Account created successfully!", {
        id: toastId,
      });

      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Registration failed.", {
        id: toastId,
      });

    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-base px-4 py-4">
      <div className="w-full max-w-sm">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-5 flex w-full items-center justify-center rounded-xl transition-opacity hover:opacity-80"
          aria-label="Stream Hub home"
        >
          <span className="whitespace-nowrap text-3xl font-bold tracking-tight text-ink">
            Stream{" "}
            <span className="bg-linear-to-r from-blue-500 to-violet-500 bg-clip-text font-extrabold text-transparent">
              Hub
            </span>
          </span>
        </button>

        <div className="mb-5 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-ink">
            Create your account
          </h1>

          <p className="mt-1.5 text-sm leading-5 text-ink-soft">
            Join StreamHub and start sharing your videos.
          </p>
        </div>

        {error && (
          <p className="mb-3 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Form */}
        <form onSubmit={submit} className="space-y-3" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm text-ink">
              Full name
            </Label>

            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

              <Input
                id="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-lg border-line bg-base pl-10 text-sm text-ink placeholder:text-ink-soft/60 focus-visible:border-ink focus-visible:ring-ink/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email" className="text-sm text-ink">
              Email address
            </Label>

            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-lg border-line bg-base pl-10 text-sm text-ink placeholder:text-ink-soft/60 focus-visible:border-ink focus-visible:ring-ink/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm text-ink">
              Password
            </Label>

            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />

              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 rounded-lg border-line bg-base pl-10 pr-12 text-sm text-ink placeholder:text-ink-soft/60 focus-visible:border-ink focus-visible:ring-ink/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-ink-soft transition-colors hover:bg-surface-strong hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            variant="chipActive"
            className="h-11 w-full mt-3 rounded-lg text-sm font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              <>
                Create account
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-ink-soft">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-ink underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>

        <div className="mt-5 border-t border-line pt-3 text-center">
          <Link
            to="/"
            className="text-xs text-ink-soft transition-colors hover:text-ink"
          >
            Back to StreamHub
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-ink-soft">
          Developed by{" "}
          <span className="font-semibold uppercase tracking-wide text-ink">
            Kheng Menghong
          </span>
        </p>
      </div>
    </main>
  );
}
