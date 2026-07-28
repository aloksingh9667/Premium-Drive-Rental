import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 flex items-center justify-center px-4 relative overflow-hidden">
        {/* Background visual */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1200&auto=format&fit=crop" 
            alt="Porsche" 
            className="w-full h-full object-cover blur-sm"
          />
        </div>

        <div className="text-center z-10 max-w-lg">
          <h1 className="font-serif text-[150px] md:text-[200px] leading-none font-bold text-primary mb-4 drop-shadow-sm">
            404
          </h1>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Page Not Found
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            The road you're looking for doesn't exist. It might have been moved or you may have followed a broken link.
          </p>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-accent rounded-full px-8 h-14 text-lg font-medium shadow-md">
            <Link href="/">
              Go to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}