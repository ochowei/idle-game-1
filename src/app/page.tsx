"use client";

import { useGameState } from "@/hooks/use-game-state";
import Header from "@/components/game/Header";
import ResourceDisplay from "@/components/game/ResourceDisplay";
import Clicker from "@/components/game/Clicker";
import UpgradeList from "@/components/game/UpgradeList";
import PrestigeSection from "@/components/game/PrestigeSection";
import LoadingScreen from "./loading";
import { Award, Bot, Sparkles, Zap } from "lucide-react";

export default function Home() {
  const {
    gameState,
    loading,
    handleGearClick,
    buyUpgrade,
    prestige,
    updateUpgradeDescription,
  } = useGameState();

  if (loading) {
    return <LoadingScreen />;
  }

  const clickUpgrades = Object.values(gameState.upgrades).filter(
    (u) => u.type === "click"
  );
  const idleUpgrades = Object.values(gameState.upgrades).filter(
    (u) => u.type === "idle"
  );

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8">
      <Header />
      <main className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 flex flex-col items-center gap-8 order-2 lg:order-1">
          <ResourceDisplay
            gears={gameState.gears}
            gearsPerClick={gameState.gearsPerClick * (1 + gameState.prestigeLevel * 0.05)}
            gearsPerSecond={gameState.gearsPerSecond * (1 + gameState.prestigeLevel * 0.05)}
          />
          <Clicker onGearClick={handleGearClick} />
        </div>

        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <UpgradeList
            title="Manual Upgrades"
            icon={<Zap className="w-5 h-5" />}
            upgrades={clickUpgrades}
            buyUpgrade={buyUpgrade}
            gears={gameState.gears}
            gameState={gameState}
            updateUpgradeDescription={updateUpgradeDescription}
          />
          <UpgradeList
            title="Automation"
            icon={<Bot className="w-5 h-5" />}
            upgrades={idleUpgrades}
            buyUpgrade={buyUpgrade}
            gears={gameState.gears}
            gameState={gameState}
            updateUpgradeDescription={updateUpgradeDescription}
          />
          <PrestigeSection
            totalGears={gameState.totalGears}
            prestigeLevel={gameState.prestigeLevel}
            onPrestige={prestige}
          />
        </div>
      </main>
    </div>
  );
}
