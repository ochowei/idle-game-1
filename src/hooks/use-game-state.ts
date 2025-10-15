"use client";

import type { GameState, Upgrade, Upgrades } from "@/types/game";
import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

const SAVE_KEY = "clickClackFactorySave";
const PRESTIGE_COST_BASE = 1e6; // 1 Million gears for the first point
const PRESTIGE_BONUS_PER_LEVEL = 0.05; // 5% bonus per prestige level

const initialUpgrades: Upgrades = {
  reinforced_gears: {
    id: "reinforced_gears",
    name: "Reinforced Clicks",
    level: 0,
    cost: 10,
    baseCost: 10,
    costMultiplier: 1.15,
    type: "click",
    baseEffect: 1,
    description: "",
  },
  auto_spinner: {
    id: "auto_spinner",
    name: "Auto-Spinner Drone",
    level: 0,
    cost: 50,
    baseCost: 50,
    costMultiplier: 1.2,
    type: "idle",
    baseEffect: 0.1,
    description: "",
  },
  lubrication_system: {
    id: "lubrication_system",
    name: "Lubrication System",
    level: 0,
    cost: 200,
    baseCost: 200,
    costMultiplier: 1.18,
    type: "click",
    baseEffect: 5,
    description: "",
  },
  assembly_line: {
    id: "assembly_line",
    name: "Drone Assembly Line",
    level: 0,
    cost: 1000,
    baseCost: 1000,
    costMultiplier: 1.25,
    type: "idle",
    baseEffect: 1,
    description: "",
  },
};

const initialGameState: GameState = {
  gears: 0,
  totalGears: 0,
  gearsPerClick: 1,
  gearsPerSecond: 0,
  upgrades: initialUpgrades,
  lastSave: Date.now(),
  lastTick: Date.now(),
  prestigeLevel: 0,
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const saveGame = useCallback((state: GameState) => {
    try {
      const stateToSave = { ...state, lastSave: Date.now() };
      localStorage.setItem(SAVE_KEY, JSON.stringify(stateToSave));
    } catch (error) {
      console.error("Failed to save game state:", error);
    }
  }, []);

  const calculateRates = (upgrades: Upgrades) => {
    let gpc = 1;
    let gps = 0;
    for (const up of Object.values(upgrades)) {
      if (up.type === 'click') {
        gpc += up.level * up.baseEffect;
      } else if (up.type === 'idle') {
        gps += up.level * up.baseEffect;
      }
    }
    return { gpc, gps };
  };

  useEffect(() => {
    const loadGame = () => {
      try {
        const savedStateJSON = localStorage.getItem(SAVE_KEY);
        if (savedStateJSON) {
          const savedState: GameState = JSON.parse(savedStateJSON);
          
          // Ensure all upgrades from initialUpgrades are present
          const currentUpgrades = { ...initialUpgrades };
          for (const key in savedState.upgrades) {
            if (currentUpgrades[key]) {
              currentUpgrades[key] = { ...currentUpgrades[key], ...savedState.upgrades[key] };
            }
          }
          savedState.upgrades = currentUpgrades;

          const now = Date.now();
          const offlineTime = (now - savedState.lastSave) / 1000;
          
          const prestigeBonus = 1 + (savedState.prestigeLevel * PRESTIGE_BONUS_PER_LEVEL);
          const { gps } = calculateRates(savedState.upgrades);
          const offlineGears = gps * prestigeBonus * offlineTime;
          
          savedState.gears += offlineGears;
          savedState.totalGears += offlineGears;
          savedState.lastTick = now;

          const { gpc: newGpc, gps: newGps } = calculateRates(savedState.upgrades);
          savedState.gearsPerClick = newGpc;
          savedState.gearsPerSecond = newGps;

          setGameState(savedState);

          if (offlineGears > 1) {
            toast({
              title: "Welcome Back!",
              description: `You earned ${Math.floor(offlineGears)} gears while you were away.`,
            });
          }
        } else {
          setGameState({ ...initialGameState, lastTick: Date.now() });
        }
      } catch (error) {
        console.error("Failed to load game state:", error);
        setGameState({ ...initialGameState, lastTick: Date.now() });
      } finally {
        setLoading(false);
      }
    };
    loadGame();
  }, [toast]);

  useEffect(() => {
    if (loading) return;
    const gameLoop = setInterval(() => {
      setGameState((prev) => {
        const now = Date.now();
        const delta = (now - prev.lastTick) / 1000;
        const prestigeBonus = 1 + (prev.prestigeLevel * PRESTIGE_BONUS_PER_LEVEL);
        const gearsToAdd = prev.gearsPerSecond * prestigeBonus * delta;
        
        return {
          ...prev,
          gears: prev.gears + gearsToAdd,
          totalGears: prev.totalGears + gearsToAdd,
          lastTick: now,
        };
      });
    }, 100);

    const saveInterval = setInterval(() => {
        setGameState(prev => {
            saveGame(prev);
            return prev;
        });
    }, 5000);

    return () => {
      clearInterval(gameLoop);
      clearInterval(saveInterval);
    };
  }, [loading, saveGame]);

  const handleGearClick = useCallback(() => {
    let gearsAdded = 0;
    setGameState((prev) => {
      const prestigeBonus = 1 + (prev.prestigeLevel * PRESTIGE_BONUS_PER_LEVEL);
      gearsAdded = prev.gearsPerClick * prestigeBonus;
      return {
        ...prev,
        gears: prev.gears + gearsAdded,
        totalGears: prev.totalGears + gearsAdded,
      };
    });
    return gearsAdded;
  }, []);

  const buyUpgrade = useCallback((upgradeId: string) => {
    setGameState((prev) => {
      const upgrade = prev.upgrades[upgradeId];
      if (!upgrade || prev.gears < upgrade.cost) {
        return prev;
      }
      const newGears = prev.gears - upgrade.cost;
      const newLevel = upgrade.level + 1;
      const newCost = Math.ceil(upgrade.baseCost * Math.pow(upgrade.costMultiplier, newLevel));

      const newUpgrades = {
        ...prev.upgrades,
        [upgradeId]: { ...upgrade, level: newLevel, cost: newCost },
      };

      const { gpc, gps } = calculateRates(newUpgrades);

      return {
        ...prev,
        gears: newGears,
        upgrades: newUpgrades,
        gearsPerClick: gpc,
        gearsPerSecond: gps,
      };
    });
  }, []);

  const updateUpgradeDescription = useCallback((upgradeId: string, description: string) => {
      setGameState(prev => {
        if (prev.upgrades[upgradeId] && prev.upgrades[upgradeId].description !== description) {
            const newUpgrades = { ...prev.upgrades };
            newUpgrades[upgradeId].description = description;
            return { ...prev, upgrades: newUpgrades };
        }
        return prev;
      });
  }, []);
  
  const prestige = useCallback(() => {
    setGameState(prev => {
        const prestigePointsToGain = Math.floor(Math.sqrt(prev.totalGears / PRESTIGE_COST_BASE));
        if(prestigePointsToGain < 1) {
             toast({
              title: "Prestige Not Ready",
              description: "You need to accumulate more gears to prestige.",
              variant: "destructive",
            });
            return prev;
        }

        const newPrestigeLevel = prev.prestigeLevel + prestigePointsToGain;
        const newState = {
            ...initialGameState,
            upgrades: JSON.parse(JSON.stringify(initialUpgrades)), // deep copy
            prestigeLevel: newPrestigeLevel,
            lastSave: Date.now(),
            lastTick: Date.now(),
        };
        saveGame(newState);

        toast({
            title: "Prestige!",
            description: `You've gained ${prestigePointsToGain} prestige levels! All production now has a ${newPrestigeLevel * PRESTIGE_BONUS_PER_LEVEL * 100}% bonus.`,
        });

        return newState;
    });
  }, [toast, saveGame]);

  return { gameState, loading, handleGearClick, buyUpgrade, prestige, updateUpgradeDescription };
};
