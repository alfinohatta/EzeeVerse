"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getAdvisory } from '@/app/actions';
import type { CryptoAdvisoryOutput } from '@/ai/flows/crypto-advisory-tool';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const advisoryFormSchema = z.object({
    investmentAmount: z.coerce.number({invalid_type_error: "Please enter a valid amount."}).min(500, "Minimum investment is ZAR 500."),
    riskTolerance: z.enum(['low', 'medium', 'high']),
    investmentGoals: z.string().min(10, "Please describe your goals in at least 10 characters."),
    preferredCryptocurrencies: z.string().optional(),
});

type AdvisoryFormValues = z.infer<typeof advisoryFormSchema>;

export default function CryptoAdvisorySection() {
    const [result, setResult] = useState<CryptoAdvisoryOutput | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<AdvisoryFormValues>({
        resolver: zodResolver(advisoryFormSchema),
        defaultValues: {
            investmentAmount: 5000,
            riskTolerance: 'medium',
            investmentGoals: 'Long-term growth and portfolio diversification.',
            preferredCryptocurrencies: 'BTC, ETH',
        },
    });

    async function onSubmit(data: AdvisoryFormValues) {
        setIsLoading(true);
        setError(null);
        setResult(null);
        const { data: advisoryData, error: advisoryError } = await getAdvisory(data);
        if (advisoryError) {
            setError(advisoryError);
        } else {
            setResult(advisoryData);
        }
        setIsLoading(false);
    }

    return (
        <section id="crypto-advisory" className="py-16 md:py-24">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">AI Crypto Advisory</h2>
                    <p className="mt-4 text-lg text-foreground/80">
                        Get personalized cryptocurrency trading recommendations for the South African market, powered by AI.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Investment Profile</CardTitle>
                            <CardDescription>Tell us about your investment preferences.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                    <FormField
                                        control={form.control}
                                        name="investmentAmount"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Investment Amount (ZAR)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder="e.g., 10000" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="riskTolerance"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Risk Tolerance</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select your risk tolerance" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="low">Low</SelectItem>
                                                        <SelectItem value="medium">Medium</SelectItem>
                                                        <SelectItem value="high">High</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="investmentGoals"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Investment Goals</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="e.g., Long-term growth, short-term gains" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                     <FormField
                                        control={form.control}
                                        name="preferredCryptocurrencies"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Preferred Cryptocurrencies (Optional)</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="e.g., BTC, ETH, SOL" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <Button type="submit" disabled={isLoading} className="w-full">
                                        {isLoading ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                                        ) : (
                                            <><Sparkles className="mr-2 h-4 w-4" /> Get AI Recommendation</>
                                        )}
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>

                    <div className="flex items-center justify-center">
                        {isLoading && (
                            <div className="text-center">
                                <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                                <p className="mt-4 text-muted-foreground">Our AI is analyzing the market...</p>
                            </div>
                        )}
                        {error && (
                            <Alert variant="destructive">
                                <AlertTitle>Error</AlertTitle>
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                        {result && (
                             <Card className="bg-secondary w-full">
                                <CardHeader>
                                    <CardTitle className="flex items-center"><Sparkles className="mr-2 h-5 w-5 text-primary" /> AI Recommendation</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-foreground/90 whitespace-pre-wrap">{result.recommendation}</p>
                                    <Alert variant="default" className="bg-background/50">
                                        <AlertTitle className="font-semibold">Disclaimer</AlertTitle>
                                        <AlertDescription>{result.disclaimer}</AlertDescription>
                                    </Alert>
                                </CardContent>
                            </Card>
                        )}
                        {!isLoading && !error && !result && (
                            <div className="text-center p-8 border-2 border-dashed rounded-lg">
                                <Sparkles className="h-12 w-12 text-muted-foreground mx-auto" />
                                <p className="mt-4 text-muted-foreground">Your personalized recommendation will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
