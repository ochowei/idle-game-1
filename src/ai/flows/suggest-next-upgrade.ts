/**
 * @fileOverview This file defines a Genkit flow that suggests the next best upgrade for the factory.
 *
 * - suggestNextUpgrade - A function that suggests the next best upgrade.
 * - SuggestNextUpgradeInput - The input type for the suggestNextUpgrade function.
 * - SuggestNextUpgradeOutput - The return type for the suggestNextUpgrade function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextUpgradeInputSchema = z.object({
  currentResources: z
    .number()
    .describe('The amount of resources the player currently has.'),
  upgradeCosts: z
    .record(z.number())
    .describe(
      'A map of upgrade names to their costs in resources. e.g. {upgrade1: 100, upgrade2: 200}.'
    ),
  upgradeBenefits: z
    .record(z.number())
    .describe(
      'A map of upgrade names to their benefits to resource generation, e.g. {upgrade1: 5, upgrade2: 10}.'
    ),
});
export type SuggestNextUpgradeInput = z.infer<typeof SuggestNextUpgradeInputSchema>;

const SuggestNextUpgradeOutputSchema = z.object({
  suggestedUpgrade: z
    .string()
    .describe(
      'The name of the suggested upgrade. Should match one of the keys in the input upgradeCosts and upgradeBenefits maps.'
    ),
  reason: z
    .string()
    .describe(
      'The reason why this upgrade is suggested, based on resource costs and generation benefits.'
    ),
});
export type SuggestNextUpgradeOutput = z.infer<typeof SuggestNextUpgradeOutputSchema>;

export async function suggestNextUpgrade(
  input: SuggestNextUpgradeInput
): Promise<SuggestNextUpgradeOutput> {
  return suggestNextUpgradeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextUpgradePrompt',
  input: {
    schema: SuggestNextUpgradeInputSchema,
  },
  output: {
    schema: SuggestNextUpgradeOutputSchema,
  },
  prompt: `You are an expert in optimizing resource management in factory simulation games.
Given the player's current resources, the costs of available upgrades, and the benefits those upgrades provide, suggest the single best upgrade for the player to purchase next.

Current Resources: {{{currentResources}}}
Upgrade Costs: {{#each upgradeCosts}}{{{@key}}}: {{{this}}}, {{/each}}
Upgrade Benefits: {{#each upgradeBenefits}}{{{@key}}}: {{{this}}}, {{/each}}

Consider both the cost and the benefit of each upgrade when making your suggestion. Choose the upgrade that will give the most return on investment, considering the players current resources.

Return your answer in JSON format.
`,
});

const suggestNextUpgradeFlow = ai.defineFlow(
  {
    name: 'suggestNextUpgradeFlow',
    inputSchema: SuggestNextUpgradeInputSchema,
    outputSchema: SuggestNextUpgradeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
