import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export default function Otp() {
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
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-white/20 text-center">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold text-foreground mb-3">Verify Your Phone</h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We've sent a 6-digit verification code to<br />
              <span className="font-medium text-foreground">+91 98765 43210</span>
            </p>
          </div>

          <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); }}>
            <div className="flex justify-center">
              <InputOTP maxLength={6}>
                <InputOTPGroup className="gap-2">
                  <InputOTPSlot index={0} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                  <InputOTPSlot index={1} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                  <InputOTPSlot index={2} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                  <InputOTPSlot index={3} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                  <InputOTPSlot index={4} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                  <InputOTPSlot index={5} className="w-12 h-14 text-xl border-border bg-muted/30 rounded-md" />
                </InputOTPGroup>
              </InputOTP>
            </div>

            <Button type="submit" className="w-full h-12 bg-primary hover:bg-accent text-primary-foreground font-semibold text-lg">
              Verify & Continue
            </Button>
          </form>

          <p className="text-sm text-muted-foreground mt-8">
            Didn't receive the code? <button className="text-primary font-medium hover:underline">Resend OTP</button>
          </p>
        </div>
      </div>
    </div>
  );
}