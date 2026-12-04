import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AuthSplitShell } from "@/components/features/auth";
import { useAuth } from "@/lib/auth-context";
import { getErrorMessage } from "@/lib/errors";

const SOFT_INPUT_CLASS =
  "h-12 sm:h-11 rounded-xl border-edge/80 bg-inset px-4 text-base sm:text-sm focus:bg-card focus:border-accent";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const loggedUser = await login({ email, password });
      if (loggedUser.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/tenant/dashboard");
      }
    } catch (err) {
      setError(getErrorMessage(err, "Unable to sign in. Please check your credentials."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitShell
      captionTitle="Welcome back home."
      captionBody="Check monthly rent statements, view electricity meter photos, and report repairs from your resident portal."
    >
      <div className="space-y-6">
        {/* Heading — concise on mobile since hero carries greeting, full editorial on desktop */}
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-fg">
            Sign in
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-fg-soft">
            Access your resident or property manager portal.
          </p>
        </div>

        {/* Clean Soft-Filled Form Directly on Warm Sheet */}
        <form onSubmit={handleLogin} className="space-y-4">
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-xl border border-danger-border bg-danger-bg px-4 py-3 text-xs sm:text-[13px] font-medium text-danger-fg"
            >
              {error}
            </div>
          )}

          <Input
            id="email"
            label="Email"
            type="email"
            inputMode="email"
            enterKeyHint="next"
            placeholder="you@example.com"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={SOFT_INPUT_CLASS}
            required
          />

          <Input
            id="password"
            label="Password"
            type="password"
            enterKeyHint="done"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${SOFT_INPUT_CLASS} pr-11`}
            required
          />

          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              className="h-12 w-full rounded-full text-sm font-semibold active:scale-[0.98] transition-transform duration-150"
              loading={loading}
            >
              {!loading && (
                <>
                  <span>Sign in</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Quiet Bottom Links */}
        <div className="space-y-2.5 border-t border-edge pt-5 text-center sm:text-left text-sm text-fg-soft">
          <p>
            Visited a room in person?{" "}
            <Link
              to="/register"
              className="font-semibold text-fg underline decoration-edge-strong underline-offset-4 hover:decoration-fg transition-colors duration-150"
            >
              Submit an application
            </Link>
          </p>
          <p className="text-xs sm:text-sm text-muted">
            Still looking for a place?{" "}
            <Link
              to="/"
              className="font-medium text-fg-soft underline decoration-edge-strong underline-offset-4 hover:text-fg hover:decoration-fg transition-colors duration-150"
            >
              Browse available rooms
            </Link>
          </p>
        </div>
      </div>
    </AuthSplitShell>
  );
}
