'use server';

import { describeUpgradeEffect, DescribeUpgradeEffectInput } from '@/ai/flows/describe-upgrade-effect';
import { suggestNextUpgrade, SuggestNextUpgradeInput, SuggestNextUpgradeOutput } from '@/ai/flows/suggest-next-upgrade';

export async function getUpgradeDescription(input: DescribeUpgradeEffectInput): Promise<string> {
    try {
        if (input.newResourceGenerationRate <= input.currentResourceGenerationRate) {
            return "Increases your gear production efficiency.";
        }
        const result = await describeUpgradeEffect(input);
        return result.description;
    } catch (error) {
        console.error("Error getting upgrade description:", error);
        return "A powerful enhancement to your factory."; // Fallback
    }
}

export async function getUpgradeSuggestion(input: SuggestNextUpgradeInput): Promise<SuggestNextUpgradeOutput | null> {
    try {
        const result = await suggestNextUpgrade(input);
        return result;
    } catch (error) {
        console.error("Error getting upgrade suggestion:", error);
        return null;
    }
}
