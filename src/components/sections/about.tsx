import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield, Globe, Zap } from "lucide-react";

export default function AboutSection() {
  const features = [
    { text: "Seamless Crypto-to-Fiat Conversion", icon: Zap },
    { text: "Enterprise-Grade Security Protocols", icon: Shield },
    { text: "Global Reach with Local Payouts", icon: Globe },
    { text: "Next-Business-Day Fiat Settlements", icon: CheckCircle },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Born in Africa, Built for the World</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse is the commercial engine of Ezeebit, one of South Africa's original crypto pioneers. While Ezeebit focused on building robust infrastructure, EzeeVerse is our answer to a critical question: how do we make digital assets a real, practical part of everyday commerce for African businesses?
          </p>
          <p className="mt-4 text-foreground/70">
            Our mission is to abstract away the complexity of the blockchain. We believe merchants shouldn't need to be crypto experts to benefit from its advantages. By providing a secure, compliant, and incredibly fast payment layer, we empower businesses to tap into a global, tech-savvy customer base, reduce transaction costs, and shield themselves from market volatility. We are not just a payment gateway; we are a bridge to the future of the African digital economy.
          </p>
        </div>
        <Card className="bg-secondary/50">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold mb-6">Our Core Commitments</h3>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <feature.icon className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                  <span className="text-lg">{feature.text}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
