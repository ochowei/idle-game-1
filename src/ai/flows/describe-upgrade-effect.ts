'use server';

/**
 * @fileOverview Generates a description of an upgrade's effect using AI.
 *
 * - describeUpgradeEffect - A function that generates the upgrade description.
 * - DescribeUpgradeEffectInput - The input type for the describeUpgradeEffect function.
 * - DescribeUpgradeEffectOutput - The return type for the describeUpgradeEffect function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DescribeUpgradeEffectInputSchema = z.object({
  upgradeName: z.string().describe('The name of the upgrade.'),
  currentResourceGenerationRate: z
    .number()
    .describe('The current resource generation rate.'),
  newResourceGenerationRate: z
    .number()
    .describe('The new resource generation rate after the upgrade.'),
  resourceName: z.string().describe('The name of the resource being generated.'),
});
export type DescribeUpgradeEffectInput = z.infer<typeof DescribeUpgradeEffectInputSchema>;

const DescribeUpgradeEffectOutputSchema = z.object({
  description: z
    .string()
    .describe('A concise and informative description of the upgrade effect.'),
});
export type DescribeUpgradeEffectOutput = z.infer<typeof DescribeUpgradeEffectOutputSchema>;

export async function describeUpgradeEffect(
  input: DescribeUpgradeEffectInput
): Promise<DescribeUpgradeEffectOutput> {
  return describeUpgradeEffectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'describeUpgradeEffectPrompt',
  input: {schema: DescribeUpgradeEffectInputSchema},
  output: {schema: DescribeUpgradeEffectOutputSchema},
  prompt: `You are an expert game designer known for writing concise and exciting upgrade descriptions.

  Given the following information, generate a short, one-sentence description of the upgrade's effect:

  Upgrade Name: {{{upgradeName}}}
  Current Resource Generation Rate: {{{currentResourceGenerationRate}}} {{{resourceName}}} per click
  New Resource Generation Rate: {{{newResourceGenerationRate}}} {{{resourceName}}} per click
  Resource Name: {{{resourceName}}}
  `,
});

const describeUpgradeEffectFlow = ai.defineFlow(
  {
    name: 'describeUpgradeEffectFlow',
    inputSchema: DescribeUpgradeEffectInputSchema,
    outputSchema: DescribeUpgradeEffectOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
