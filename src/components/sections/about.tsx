import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function AboutSection() {
  const features = [
    "Seamless Crypto-to-Fiat Conversion",
    "Enterprise-Grade Security Protocols",
    "E-commerce & Retail POS Solutions",
    "Dedicated Local Support",
    "Regulatory Compliance Assured",
    "Next-Business-Day Fiat Payouts",
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-secondary">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">The Future of African Commerce is Digital</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse is the digital dimension of Ezeebit, a pioneering South-African crypto payment infrastructure and e-POS platform. We are building the rails for the next generation of commerce in Africa, empowering merchants to transcend traditional financial borders.
          </p>
          <p className="mt-4 text-foreground/70">
            Our mission is to unlock economic potential by making digital currency transactions as simple, secure, and commonplace as traditional card payments. By providing low-fee, fast, and compliant payment infrastructure, we enable businesses of all sizes—from bustling physical retail stores to innovative e-commerce empires—to connect with a global crypto-native customer base. We handle the complexity so you can focus on growth.
          </p>
        </div>
        <Card className="bg-background">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Our Core Commitments</h3>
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
