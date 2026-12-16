import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { IceCreamCone, Eye, EyeOff, LoaderCircle } from "lucide-react";

function RegisterForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/register`,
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
        throw new Error(data.message || data.error || "Registration failed");
      }

      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-pistachio/50 px-6 py-16 lg:py-24">
      <div className="max-w-md mx-auto bg-white border rounded-3xl shadow-sm p-8 sm:p-10">
        <IceCreamCone className="size-12 text-raspberry mx-auto mb-5" />

        <h1 className="font-heading text-4xl font-bold text-center">
          Join the sweet side.
        </h1>

        <p className="text-chocolate/70 text-center mt-3">
          Create your Gelato Bliss account.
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
                autoComplete="new-password"
                placeholder="Create a password"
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

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium mb-2"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full h-12 border rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-raspberry/30"
              required
            />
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
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <p className="text-center text-sm text-chocolate/70 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-raspberry font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}

export default RegisterForm;
