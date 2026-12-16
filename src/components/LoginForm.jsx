import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { IceCreamCone, Eye, EyeOff, LoaderCircle } from "lucide-react";

function LoginForm() {
  const { setToken, setUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Login failed");
      }

      setToken(data.token);
      setUser(data.user);

      if (data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/products");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-strawberry/30 px-6 py-16 lg:py-24">
      <div className="max-w-md mx-auto bg-white border rounded-3xl shadow-sm p-8 sm:p-10">
        <IceCreamCone className="size-12 text-raspberry mx-auto mb-5" />

        <h1 className="font-heading text-4xl font-bold text-center">
          Welcome back!
        </h1>

        <p className="text-chocolate/70 text-center mt-3">
          Sign in for your next scoop of happiness.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5 mt-8">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full h-12 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-raspberry/30"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full h-12 border rounded-xl pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-raspberry/30"
                required
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-chocolate/60"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="bg-red-50 text-red-700 text-sm rounded-xl p-4"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-full"
          >
            {loading && <LoaderCircle className="size-5 animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="text-center text-sm text-chocolate/70 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-raspberry font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default LoginForm;
