"use client";
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

const pricingData = {
  ZAR: {
    standard: {
      fee: "1.5%",
      description: "Ideal for growing businesses & e-commerce stores.",
      features: [
        "Up to R500,000 monthly volume",
        "All supported digital assets",
        "Guaranteed Next-Day ZAR Settlement",
        "Plugins for Shopify & WooCommerce",
        "Full API Access",
        "Email & Telephonic Business Hour Support"
      ]
    },
    enterprise: {
      fee: "Custom",
      description: "For high-volume merchants and platforms.",
      features: [
        "Everything in Standard, plus:",
        "Custom, volume-based fee structures",
        "Dedicated Account & Integration Manager",
        "24/7 Premium Technical Support SLA",
        "Bespoke Treasury & Multi-currency Services",
        "Co-marketing & Partnership Opportunities"
      ]
    }
  },
  USD: {
    standard: {
      fee: "1.0%",
      description: "For businesses operating primarily in USD.",
      features: [
        "Up to $30,000 monthly volume",
        "All supported digital assets",
        "Guaranteed Next-Day USD Settlement",
        "Plugins for Shopify & WooCommerce",
        "Full API Access",
        "International Email Support"
      ]
    },
    enterprise: {
      fee: "Custom",
      description: "For global enterprises and platforms.",
      features: [
        "Everything in Standard, plus:",
        "Aggressive volume-based fee structures",
        "Dedicated Global Account Manager",
        "24/7 Premium Technical Support SLA",
        "Advanced Multi-currency Treasury Solutions",
        "Strategic Partnership Programs"
      ]
    }
  },
};

export default function PricingSection() {
  const [currency, setCurrency] = useState<'ZAR' | 'USD'>('ZAR');

  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Fair, Transparent, and Built to Scale</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Focus on your growth, not on complex fees. Our pricing is simple: a small, predictable fee on transactions you actually process. No monthly costs, no setup charges, no hidden surprises.
          </p>
        </div>

        <div className="flex justify-center my-10">
            <RadioGroup defaultValue="ZAR" onValueChange={(value) => setCurrency(value as 'ZAR' | 'USD')} className="flex items-center space-x-4 p-2 bg-background rounded-lg border">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ZAR" id="zar" />
                    <Label htmlFor="zar">ZAR Settlement</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="USD" id="usd" />
                    <Label htmlFor="usd">USD Settlement</Label>
                </div>
            </RadioGroup>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="flex flex-col bg-background">
            <CardHeader>
              <CardTitle className="text-2xl">Standard</CardTitle>
              <CardDescription>{pricingData[currency].standard.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold">{pricingData[currency].standard.fee}</span>
                <span className="text-muted-foreground">per transaction</span>
              </div>
              <p className="text-muted-foreground mt-2 mb-6">All features included. Pay as you go.</p>
              <ul className="space-y-3 text-sm">
                {pricingData[currency].standard.features.map(feat => (
                  <li key={feat} className="flex items-center">
                    <Check className="h-4 w-4 mr-3 text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="mt-4">
              <Button className="w-full" size="lg">Get Started</Button>
            </CardFooter>
          </Card>
          <Card className="border-primary/80 border-2 flex flex-col relative shadow-primary/20 shadow-xl bg-background">
            <div className="absolute top-0 right-4 -mt-3 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">High Volume</div>
            <CardHeader>
              <CardTitle className="text-2xl">Enterprise</CardTitle>
              <CardDescription>{pricingData[currency].enterprise.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold mb-4">{pricingData[currency].enterprise.fee}</div>
              <p className="text-muted-foreground mb-6">Let's design a plan that fits your scale.</p>
              <ul className="space-y-3 text-sm">
                {pricingData[currency].enterprise.features.map(feat => (
                  <li key={feat} className="flex items-center">
                    <Check className="h-4 w-4 mr-3 text-primary" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="mt-4">
              <Button className="w-full" variant="outline" size="lg">Contact Sales</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
