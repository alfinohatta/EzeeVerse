'use server';
/**
 * @fileOverview Provides AI-driven cryptocurrency trading recommendations tailored to the South African market.
 *
 * - cryptoAdvisory - A function that takes cryptocurrency trading criteria as input and returns AI-driven recommendations.
 * - CryptoAdvisoryInput - The input type for the cryptoAdvisory function.
 * - CryptoAdvisoryOutput - The return type for the cryptoAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CryptoAdvisoryInputSchema = z.object({
  investmentAmount: z.number().describe('The amount of ZAR to invest.'),
  riskTolerance: z.enum(['low', 'medium', 'high']).describe('The level of risk the user is willing to take.'),
  investmentGoals: z.string().describe('The investment goals of the user, e.g., long-term growth, short-term gains.'),
  preferredCryptocurrencies: z.string().optional().describe('Optional list of preferred cryptocurrencies.'),
});
export type CryptoAdvisoryInput = z.infer<typeof CryptoAdvisoryInputSchema>;

const CryptoAdvisoryOutputSchema = z.object({
  recommendation: z.string().describe('AI-driven cryptocurrency trading recommendation tailored to the South African market.'),
  disclaimer: z.string().describe('Important disclaimer about the risks of cryptocurrency trading.'),
});
export type CryptoAdvisoryOutput = z.infer<typeof CryptoAdvisoryOutputSchema>;

export async function cryptoAdvisory(input: CryptoAdvisoryInput): Promise<CryptoAdvisoryOutput> {
  return cryptoAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cryptoAdvisoryPrompt',
  input: {schema: CryptoAdvisoryInputSchema},
  output: {schema: CryptoAdvisoryOutputSchema},
  prompt: `You are an AI assistant specializing in providing cryptocurrency trading advice for the South African market.

  Based on the user's input criteria, provide a tailored recommendation, including specific cryptocurrencies to consider and a brief explanation of why they are suitable.

  Investment Amount (ZAR): {{investmentAmount}}
  Risk Tolerance: {{riskTolerance}}
  Investment Goals: {{investmentGoals}}
  Preferred Cryptocurrencies: {{preferredCryptocurrencies}}

  Include the following disclaimer at the end of your recommendation:
  "Disclaimer: Cryptocurrency trading involves substantial risk of loss and is not suitable for all investors. Past performance is not indicative of future results. Seek advice from a financial advisor."
  `,
});

const cryptoAdvisoryFlow = ai.defineFlow(
  {
    name: 'cryptoAdvisoryFlow',
    inputSchema: CryptoAdvisoryInputSchema,
    outputSchema: CryptoAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
