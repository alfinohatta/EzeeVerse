"use client";
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const pricingData = {
  ZAR: {
    standard: { fee: "1.5%", features: ["All major cryptocurrencies", "Next-day ZAR settlement", "Online & ePOS", "Basic support"] },
    enterprise: { fee: "Custom", features: ["Volume discounts", "Dedicated account manager", "API access & integration support", "24/7 premium support"] }
  },
  USD: {
    standard: { fee: "1.0%", features: ["All major cryptocurrencies", "Next-day ZAR settlement", "Online & ePOS", "Basic support"] },
    enterprise: { fee: "Custom", features: ["Volume discounts", "Dedicated account manager", "API access & integration support", "24/7 premium support"] }
  },
};

export default function PricingSection() {
  const [currency, setCurrency] = useState<'ZAR' | 'USD'>('ZAR');

  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-lg text-foreground/80">
            No hidden fees. No setup costs. Just a straightforward fee per transaction.
          </p>
        </div>

        <div className="flex justify-center my-8">
            <RadioGroup defaultValue="ZAR" onValueChange={(value) => setCurrency(value as 'ZAR' | 'USD')} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ZAR" id="zar" />
                    <Label htmlFor="zar">ZAR</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="USD" id="usd" />
                    <Label htmlFor="usd">USD</Label>
                </div>
            </RadioGroup>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Standard</CardTitle>
              <CardDescription>For most businesses and startups.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold mb-4">{pricingData[currency].standard.fee}</div>
              <p className="text-muted-foreground mb-6">per successful transaction</p>
              <ul className="space-y-3">
                {pricingData[currency].standard.features.map(feat => (
                  <li key={feat} className="flex items-center">
                    <Check className="h-5 w-5 mr-3 text-green-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" size="lg">Get Started</Button>
            </CardFooter>
          </Card>
          <Card className="border-primary border-2 flex flex-col relative shadow-primary/20 shadow-lg">
            <div className="absolute top-0 right-4 -mt-3 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">Most Popular</div>
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <CardDescription>For high-volume merchants and platforms.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold mb-4">{pricingData[currency].enterprise.fee}</div>
              <p className="text-muted-foreground mb-6">Tailored to your needs</p>
              <ul className="space-y-3">
                {pricingData[currency].enterprise.features.map(feat => (
                  <li key={feat} className="flex items-center">
                    <Check className="h-5 w-5 mr-3 text-green-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant="outline" size="lg">Contact Sales</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
