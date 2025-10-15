import { Cog } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="flex items-center gap-4">
        <Cog className="w-16 h-16 text-primary animate-spin" />
        <h1 className="text-4xl font-headline font-bold tracking-tighter">
          ClickClack Factory
        </h1>
      </div>
      <p className="mt-4 text-muted-foreground">Firing up the engines...</p>
    </div>
  );
}
