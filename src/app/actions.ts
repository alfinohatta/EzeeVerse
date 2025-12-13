"use server";

import { z } from 'zod';
import { cryptoAdvisory, type CryptoAdvisoryInput, type CryptoAdvisoryOutput } from '@/ai/flows/crypto-advisory-tool';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function handleContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    company: formData.get('company'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      type: "error",
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors in the form.',
    };
  }

  // Simulate saving to a database
  console.log('New contact form submission:', validatedFields.data);

  return {
    type: "success",
    message: 'Thank you for your message! We will get back to you soon.',
  };
}

const advisorySchema = z.object({
    investmentAmount: z.coerce.number().min(1, "Investment amount is required."),
    riskTolerance: z.enum(['low', 'medium', 'high']),
    investmentGoals: z.string().min(3, "Investment goals are required."),
    preferredCryptocurrencies: z.string().optional(),
});

export async function getAdvisory(input: CryptoAdvisoryInput): Promise<{ data: CryptoAdvisoryOutput | null, error: string | null }> {
    const validatedFields = advisorySchema.safeParse(input);

    if (!validatedFields.success) {
        return { data: null, error: "Invalid input." };
    }

    try {
        const result = await cryptoAdvisory(validatedFields.data);
        return { data: result, error: null };
    } catch (e) {
        console.error(e);
        return { data: null, error: "Failed to get advisory from AI. Please try again later." };
    }
}
