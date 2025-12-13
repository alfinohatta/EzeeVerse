import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const features = [
    "Low-Fee Transactions",
    "Fast, Compliant Payment Rails",
    "Multi-Currency & Stablecoin Support",
    "Next-Business-Day Fiat Payouts",
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">About EzeeVerse</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse is the digital dimension of Ezeebit, a pioneering South-African crypto payment infrastructure and e-POS platform. Our mission is to empower merchants across Africa by bridging the gap between crypto-native assets and everyday commerce.
          </p>
          <p className="mt-4 text-foreground/70">
            We believe in a future where digital currency transactions are as simple and common as traditional card payments. By providing low-fee, fast, and compliant payment rails, we enable businesses of all sizes—from physical retail stores to sprawling e-commerce empires—to tap into the growing world of cryptocurrency.
          </p>
        </div>
        <Card className="bg-background">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Core Advantages</h3>
            <ul className="space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
