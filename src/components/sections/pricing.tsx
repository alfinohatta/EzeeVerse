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
      description: "For startups, SMEs, and e-commerce stores ready for growth.",
      features: [
        "Up to R1,000,000 monthly volume",
        "Acceptance of all supported digital assets",
        "Guaranteed T+1 ZAR Settlement to any SA bank",
        "One-click plugins for Shopify & WooCommerce",
        "Full REST API and Sandbox Access",
        "Business Hour Telephonic & Email Support"
      ]
    },
    enterprise: {
      fee: "Bespoke",
      description: "For high-volume businesses and platforms seeking a financial partner.",
      features: [
        "All features from the Standard plan, plus:",
        "Aggressive, volume-based fee structure",
        "Dedicated Account & Integration Manager",
        "24/7/365 Premium Technical Support SLA",
        "Custom Treasury & Multi-currency Services (USD, EUR)",
        "Co-marketing & Strategic Partnership Programs",
        "Early access to beta features"
      ]
    }
  },
  USD: {
    standard: {
      fee: "1.0%",
      description: "For international businesses and those operating in USD.",
      features: [
        "Up to $50,000 in monthly transaction volume",
        "Acceptance of all supported digital assets",
        "Guaranteed T+1 USD Settlement via SWIFT/Fedwire",
        "One-click plugins for Shopify & WooCommerce",
        "Full REST API and Sandbox Access",
        "Global Email Support with 24-hour response SLA"
      ]
    },
    enterprise: {
      fee: "Bespoke",
      description: "For global enterprises and fintech platforms.",
      features: [
        "All features from the Standard plan, plus:",
        "Highly competitive, tailored fee structures",
        "Dedicated Global Account Management Team",
        "24/7/365 Premium Technical Support SLA",
        "Advanced Multi-currency Treasury & FX Solutions",
        "Strategic and technical partnership opportunities",
        "Access to our core engineering team"
      ]
    }
  },
};

export default function PricingSection() {
  const [currency, setCurrency] = useState<'ZAR' | 'USD'>('ZAR');

  return (
    <section id="pricing" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Simple, Transparent Pricing That Scales With You</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We believe in radical transparency. Our pricing is designed to be predictable and fair, with a single fee on successful transactions. No hidden costs, no monthly retainers, no surprises.
          </p>
        </div>

        <div className="flex justify-center my-10">
            <RadioGroup defaultValue="ZAR" onValueChange={(value) => setCurrency(value as 'ZAR' | 'USD')} className="flex items-center space-x-4 p-2 bg-background/50 rounded-lg border backdrop-blur-sm">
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
          <Card className="flex flex-col bg-card/50 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Standard Plan</CardTitle>
              <CardDescription>{pricingData[currency].standard.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-extrabold">{pricingData[currency].standard.fee}</span>
                <span className="text-muted-foreground">per successful transaction</span>
              </div>
              <p className="text-muted-foreground mt-2 mb-6">All the tools you need to get started.</p>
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
              <Button className="w-full shadow-lg shadow-primary/20" size="lg">Start with Standard</Button>
            </CardFooter>
          </Card>
          <Card className="border-primary/80 border-2 flex flex-col relative shadow-primary/20 shadow-xl bg-card/50 backdrop-blur-sm">
            <div className="absolute top-0 right-4 -mt-3 bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold rounded-full">High Volume</div>
            <CardHeader>
              <CardTitle className="text-2xl">Enterprise Plan</CardTitle>
              <CardDescription>{pricingData[currency].enterprise.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold mb-4">{pricingData[currency].enterprise.fee}</div>
              <p className="text-muted-foreground mb-6">A true partnership with tailored solutions.</p>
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
              <Button className="w-full" variant="outline" size="lg">Contact Enterprise Sales</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
