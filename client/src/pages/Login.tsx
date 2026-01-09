import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Gamepad2 } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-md p-8 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-card border border-primary/30 rounded-2xl mb-6 shadow-[0_0_20px_rgba(0,243,255,0.2)]">
            <Gamepad2 className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 tracking-wide">WELCOME BACK</h1>
          <p className="text-muted-foreground">Enter the nexus of gaming.</p>
        </div>

        <div className="bg-card/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
          <div className="space-y-4">
            <a href="/api/login">
              <Button className="w-full h-12 bg-white text-black hover:bg-gray-200 font-bold transition-all relative overflow-hidden group">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Continue with Google
                </span>
              </Button>
            </a>

            <div className="relative py-4">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
               <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Or continue with email</span></div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="w-full h-12 px-4 bg-background/50 border border-white/10 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-white placeholder-muted-foreground transition-all"
                />
              </div>
              <div className="space-y-2">
                <input 
                  type="password" 
                  placeholder="Password"
                  className="w-full h-12 px-4 bg-background/50 border border-white/10 rounded-lg focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none text-white placeholder-muted-foreground transition-all"
                />
              </div>
              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                Sign In
              </Button>
            </form>
          </div>
          
          <div className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account? <Link href="/register" className="text-primary hover:underline font-bold">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
