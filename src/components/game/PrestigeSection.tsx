"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, RotateCcw } from "lucide-react";
import { formatNumber } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface PrestigeSectionProps {
  totalGears: number;
  prestigeLevel: number;
  onPrestige: () => void;
}

const PRESTIGE_COST_BASE = 1e6;

export default function PrestigeSection({
  totalGears,
  prestigeLevel,
  onPrestige,
}: PrestigeSectionProps) {
  const prestigePointsToGain = Math.floor(Math.sqrt(totalGears / PRESTIGE_COST_BASE));
  const canPrestige = prestigePointsToGain > 0;
  const currentBonus = (prestigeLevel * 5).toFixed(0);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="text-amber-400" />
          Prestige
        </CardTitle>
        <CardDescription>
          Reset your progress for a permanent boost.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <p>
          Current Level: <span className="font-bold">{prestigeLevel}</span>
        </p>
        <p>
          Current Bonus:{" "}
          <span className="font-bold text-primary">+{currentBonus}%</span> to all production
        </p>
        <p>
          Gears to next point: <span className="font-mono">{formatNumber(PRESTIGE_COST_BASE * Math.pow(prestigeLevel + 1, 2))}</span>
        </p>
        <p>
          Points on Reset: <span className="font-bold">{prestigePointsToGain}</span>
        </p>
      </CardContent>
      <CardFooter>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="w-full" disabled={!canPrestige}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Prestige
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to prestige?</AlertDialogTitle>
              <AlertDialogDescription>
                This will reset your gears and upgrades, but you will gain {prestigePointsToGain} prestige level(s) for a permanent bonus to all future production.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onPrestige}>Prestige</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
