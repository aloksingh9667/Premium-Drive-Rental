import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Shield } from "lucide-react";
import { SiGoogle } from "react-icons/si";

export default function Login() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background with luxury feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-secondary/95 z-10 backdrop-blur-sm"></div>
        <img 
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Car Dark" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 w-full max-w-md px-4">
        {/* Logo */}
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

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Sign in to access your premium drives.</p>
          </div>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); }}>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="johndoe@example.com" className="h-12 bg-muted/50" required />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-sm font-medium text-primary hover:underline">Forgot Password?</Link>
              </div>
              <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-muted/50" required />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="remember" />
              <label htmlFor="remember" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground/80">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" className="w-full h-12 bg-primary hover:bg-accent text-primary-foreground font-semibold text-lg mt-2">
              Login
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <Button variant="outline" className="w-full h-12 mt-6 font-medium border-border hover:bg-muted/50">
              <SiGoogle className="mr-2 h-5 w-5" />
              Google
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account? <Link href="/signup" className="text-primary font-medium hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}