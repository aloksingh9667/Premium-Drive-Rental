import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { login, user } = useAuth();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const loggedInUser = await login(email, password);
      // Redirect admin to admin panel, regular users to dashboard
      if (loggedInUser?.isAdmin) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err: any) {
      setError(err.message ?? "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-secondary/95 z-10 backdrop-blur-sm" />
        <img
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Car"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 w-full max-w-md px-4">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex flex-col items-center gap-3 group">
            <div className="bg-primary/20 p-3 rounded-2xl text-primary flex items-center justify-center backdrop-blur-md border border-primary/30 group-hover:bg-primary/30 transition-colors">
              <Shield className="w-10 h-10 fill-primary stroke-primary" />
            </div>
            <div className="flex flex-col items-center">
              <span className="font-serif font-bold text-3xl tracking-wide text-white leading-none">LUXORA</span>
              <span className="text-[10px] font-sans font-semibold tracking-[0.3em] text-primary mt-1">PREMIUM SELF DRIVE</span>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Sign in to access your premium drives.</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl px-4 py-3 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email" type="email" placeholder="johndoe@example.com"
                className="h-12 bg-muted/50" required autoComplete="email"
                value={email} onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-sm font-medium text-primary hover:underline">Forgot Password?</Link>
              </div>
              <div className="relative">
                <Input
                  id="password" type={showPw ? "text" : "password"}
                  placeholder="••••••••" className="h-12 bg-muted/50 pr-12" required
                  autoComplete="current-password"
                  value={password} onChange={e => setPassword(e.target.value)}
                />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">Remember me for 30 days</Label>
            </div>

            <Button type="submit" disabled={loading} className="w-full h-12 bg-primary hover:bg-accent text-primary-foreground rounded-xl font-bold text-base">
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in…
                </div>
              ) : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary font-semibold hover:underline">Create Account</Link>
          </p>

          <div className="mt-4 rounded-xl bg-muted/50 border border-border px-4 py-3 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Demo: </span>
            Register a new account to get started
          </div>
        </div>
      </div>
    </div>
  );
}
