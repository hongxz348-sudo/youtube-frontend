import { useState } from "react";
import {
  Loader2,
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
import validateLogin from "@/lib/validations/authValidation";
import { toast } from "sonner";
import { useAuthContext } from "@/contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { signIn, loading, error } = useAuth();
  const { setIsLogged } = useAuthContext();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [validate, setValidate] = useState({});

  const submit = async (e) => {
    e.preventDefault();
  

    const validationErrors = validateLogin({ email, password });
    setValidate(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;
    
    const toastId = toast.loading("Loging your account...");
    try {
      const response = await signIn({
        email: email.trim(),
        password,
      });
      if (response) {
        localStorage.setItem("token", response?.token);
      }
      setIsLogged(true);
      toast.success("Account created successfully!", {
        id: toastId,
      });

      navigate("/");
    } catch (err) {
      console.log(err);
      toast.error("Registration failed.", {
        id: toastId,
      });
    }
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-base px-4 py-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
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

        {/* Heading */}
        <div className="mb-5 text-center">
          <h1 className="text-xl font-semibold tracking-tight text-ink">
            Welcome back
          </h1>

          <p className="mt-1.5 text-sm leading-5 text-ink-soft">
            Sign in to continue watching your favorite videos.
          </p>
        </div>

        {/* Error */}
        {error && (
          <p className="mb-3 rounded-lg border border-red-500/20 bg-red-500/5 px-3 py-2.5 text-sm text-red-500">
            {error}
          </p>
        )}

        {/* Form */}
        <form onSubmit={submit} className="space-y-3" noValidate>
          {/* Email */}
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
                onChange={(e) => {
                  const value = e.target.value;
                  setEmail(value);
                  if (validate.email) {
                    setValidate((prev) => ({
                      ...prev,
                      email: "",
                    }));
                  }
                }}
                className={
                  validate.email
                    ? "h-11 rounded-lg border-red-500! bg-base pl-10 pr-12 text-sm text-ink focus-visible:ring-red-500/10"
                    : "h-11 rounded-lg border-line bg-base pl-10 pr-12 text-sm text-ink focus-visible:border-ink focus-visible:ring-ink/10"
                }
              />
            </div>
            {validate.email && (
              <p className="text-sm text-red-500">{validate.email}</p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <Label htmlFor="password" className="text-sm text-ink">
              Password
            </Label>

            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  const value = e.target.value;
                  setPassword(value);
                  if (validate.password) {
                    setValidate((prev) => ({
                      ...prev,
                      password: "",
                    }));
                  }
                }}
                className={
                  validate.password
                    ? "h-11 rounded-lg border-red-500! bg-base pl-10 pr-12 text-sm text-ink focus-visible:ring-red-500/10"
                    : "h-11 rounded-lg border-line bg-base pl-10 pr-12 text-sm text-ink focus-visible:border-ink focus-visible:ring-ink/10"
                }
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
            {validate.password && (
              <p className="text-sm text-red-500">{validate.password}</p>
            )}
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
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </form>

        {/* Register */}
        <p className="mt-5 text-center text-sm text-ink-soft">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-ink underline-offset-4 hover:underline"
          >
            Create account
          </Link>
        </p>

        {/* Footer */}
        <div className="mt-5 border-t border-line pt-3 text-center">
          <Link
            to="/"
            className="text-xs text-ink-soft transition-colors hover:text-ink"
          >
            Back to StreamHub
          </Link>
        </div>

        {/* Developer Credit */}
        <p className="mt-4 text-center text-xs text-ink-soft">
          Developed by{" "}
          <span className="font-semibold tracking-wide text-ink uppercase">
            Kheng Menghong
          </span>
        </p>
      </div>
    </main>
  );
}
