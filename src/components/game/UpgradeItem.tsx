"use client";

import type { Upgrade } from "@/types/game";
import { formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Cog } from "lucide-react";

interface UpgradeItemProps {
  upgrade: Upgrade;
  onBuy: (id: string) => void;
  canAfford: boolean;
}

export default function UpgradeItem({
  upgrade,
  onBuy,
  canAfford,
}: UpgradeItemProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg border p-3 transition-all"
      )}
    >
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">{upgrade.name}</h4>
          <Badge variant="secondary">Lvl {upgrade.level}</Badge>
        </div>
        <p className="text-sm text-muted-foreground min-h-[20px]">
          {upgrade.description}
        </p>
        <div className="flex items-center gap-2 text-sm font-mono">
            <Cog className="w-4 h-4 text-muted-foreground" />
            <span>{formatNumber(upgrade.cost)}</span>
        </div>
      </div>
      <Button
        size="sm"
        onClick={() => onBuy(upgrade.id)}
        disabled={!canAfford}
      >
        Buy
      </Button>
    </div>
  );
}
