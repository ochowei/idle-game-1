import { formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cog, Zap, Bot } from "lucide-react";

interface ResourceDisplayProps {
  gears: number;
  gearsPerClick: number;
  gearsPerSecond: number;
}

export default function ResourceDisplay({
  gears,
  gearsPerClick,
  gearsPerSecond,
}: ResourceDisplayProps) {
  return (
    <Card className="w-full max-w-2xl text-center shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Cog className="w-6 h-6" />
          Current Gears
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-5xl font-bold font-mono tracking-tight text-primary">
          {formatNumber(gears)}
        </p>
        <div className="flex justify-center gap-6 mt-4 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>{formatNumber(gearsPerClick)}/click</span>
          </div>
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-sky-500" />
            <span>{formatNumber(gearsPerSecond)}/sec</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
