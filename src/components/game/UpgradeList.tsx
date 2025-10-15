"use client";

import type { Upgrade } from "@/types/game";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import UpgradeItem from "./UpgradeItem";

interface UpgradeListProps {
  title: string;
  icon: React.ReactNode;
  upgrades: Upgrade[];
  buyUpgrade: (id: string) => void;
  gears: number;
}

export default function UpgradeList({
  title,
  icon,
  upgrades,
  buyUpgrade,
  gears,
}: UpgradeListProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            {icon}
            {title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64 w-full pr-4">
          <div className="space-y-4">
            {upgrades.map((upgrade) => (
              <UpgradeItem
                key={upgrade.id}
                upgrade={upgrade}
                onBuy={buyUpgrade}
                canAfford={gears >= upgrade.cost}
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
