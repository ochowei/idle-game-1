"use client";

import type { GameState, Upgrade, Upgrades } from "@/types/game";
import { useState, useTransition } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import UpgradeItem from "./UpgradeItem";
import { Loader2, Sparkles } from "lucide-react";
import { getUpgradeSuggestion } from "@/app/actions";

interface UpgradeListProps {
  title: string;
  icon: React.ReactNode;
  upgrades: Upgrade[];
  buyUpgrade: (id: string) => void;
  gears: number;
  gameState: GameState;
  updateUpgradeDescription: (id: string, description: string) => void;
}

export default function UpgradeList({
  title,
  icon,
  upgrades,
  buyUpgrade,
  gears,
  gameState,
  updateUpgradeDescription,
}: UpgradeListProps) {
  const [suggestedUpgrade, setSuggestedUpgrade] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSuggestion = () => {
    startTransition(async () => {
      const availableUpgrades = upgrades.filter(u => u.cost <= gameState.gears);
      if (availableUpgrades.length < 2) return;

      const upgradeCosts = availableUpgrades.reduce((acc, u) => {
        acc[u.id] = u.cost;
        return acc;
      }, {} as Record<string, number>);

      const upgradeBenefits = availableUpgrades.reduce((acc, u) => {
        const prestigeBonus = 1 + gameState.prestigeLevel * 0.05;
        acc[u.id] = u.baseEffect * prestigeBonus;
        return acc;
      }, {} as Record<string, number>);


      const suggestion = await getUpgradeSuggestion({
        currentResources: gameState.gears,
        upgradeCosts,
        upgradeBenefits,
      });

      if (suggestion) {
        setSuggestedUpgrade(suggestion.suggestedUpgrade);
      }
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            {icon}
            {title}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={handleSuggestion} disabled={isPending}>
            {isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 text-primary" />
            )}
            <span className="ml-2 hidden sm:inline">Suggest</span>
          </Button>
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
                isSuggested={suggestedUpgrade === upgrade.id}
                gameState={gameState}
                updateUpgradeDescription={updateUpgradeDescription}
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
