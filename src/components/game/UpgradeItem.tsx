"use client";

import { useEffect, useState, useTransition } from "react";
import type { GameState, Upgrade } from "@/types/game";
import { formatNumber } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getUpgradeDescription } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Sparkles, Cog, Loader2 } from "lucide-react";

interface UpgradeItemProps {
  upgrade: Upgrade;
  onBuy: (id: string) => void;
  canAfford: boolean;
  isSuggested: boolean;
  gameState: GameState;
  updateUpgradeDescription: (id: string, description: string) => void;
}

export default function UpgradeItem({
  upgrade,
  onBuy,
  canAfford,
  isSuggested,
  gameState,
  updateUpgradeDescription,
}: UpgradeItemProps) {
  const [description, setDescription] = useState(upgrade.description);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!upgrade.description) {
      startTransition(async () => {
        const prestigeBonus = 1 + gameState.prestigeLevel * 0.05;
        let currentRate = 0;
        if(upgrade.type === 'click') {
          currentRate = (gameState.gearsPerClick - (upgrade.level * upgrade.baseEffect)) * prestigeBonus;
        } else {
          currentRate = (gameState.gearsPerSecond - (upgrade.level * upgrade.baseEffect)) * prestigeBonus;
        }
        
        const newRate = currentRate + (upgrade.baseEffect * prestigeBonus);

        const fetchedDesc = await getUpgradeDescription({
          upgradeName: upgrade.name,
          currentResourceGenerationRate: currentRate,
          newResourceGenerationRate: newRate,
          resourceName: "Gears",
        });
        
        setDescription(fetchedDesc);
        updateUpgradeDescription(upgrade.id, fetchedDesc);
      });
    }
  }, [upgrade.id, upgrade.name, upgrade.baseEffect, upgrade.type, upgrade.description, updateUpgradeDescription, gameState.gearsPerClick, gameState.gearsPerSecond, gameState.prestigeLevel, upgrade.level]);

  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-lg border p-3 transition-all",
        isSuggested && "border-primary shadow-lg"
      )}
    >
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">{upgrade.name}</h4>
          <Badge variant="secondary">Lvl {upgrade.level}</Badge>
        </div>
        <p className="text-sm text-muted-foreground min-h-[20px]">
          {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : description}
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
      {isSuggested && (
        <div className="absolute -top-2 -left-2">
            <Badge className="bg-primary hover:bg-primary">
                <Sparkles className="w-3 h-3 mr-1"/>
                Best Buy
            </Badge>
        </div>
      )}
    </div>
  );
}
