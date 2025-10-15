import { Cog } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-center gap-4 text-center">
      <Cog className="w-10 h-10 sm:w-12 sm:h-12 text-primary animate-spin-slow" />
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold tracking-tighter">
        ClickClack Factory
      </h1>
      <Cog className="w-10 h-10 sm:w-12 sm:h-12 text-primary animate-spin-slow-reverse" />
    </header>
  );
}

// Add these to a tailwind config if this were a real project
// animation: { 'spin-slow': 'spin 3s linear infinite', 'spin-slow-reverse': 'spin 3s linear infinite reverse' }
