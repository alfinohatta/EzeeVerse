import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Shield, Globe, Zap } from "lucide-react";

export default function AboutSection() {
  const features = [
    { text: "Frictionless Value Transfer: Leverage crypto for speed, not speculation.", icon: Zap },
    { text: "Ironclad Security & Compliance: Enterprise-grade security in a regulated framework.", icon: Shield },
    { text: "Borderless Commerce, Local Settlement: Access global markets, receive local currency.", icon: Globe },
    { text: "Guaranteed Payouts: Your revenue is shielded from market volatility, settled promptly.", icon: CheckCircle },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-transparent">
      <div className="container grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-headline">From African Soil, For a Digital Globe</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse wasn't born in a boardroom; it was forged from a decade of experience building resilient crypto infrastructure in South Africa with our parent, Ezeebit. We saw the blockchain's raw power but also its profound user-unfriendliness. EzeeVerse is our answer. It's the commercial-grade engine designed to make digital assets a boringly reliable and exceptionally efficient tool for African businesses.
          </p>
          <p className="mt-4 text-foreground/70">
            Our guiding philosophy is "complexity abstraction." We believe a merchant in Durban or a developer in Nairobi shouldn't need a PhD in cryptography to benefit from decentralized finance. Our mission is to build the secure, compliant, and hyper-efficient financial rails that connect African businesses to the burgeoning global digital economy. We're not just a payment processor; we're building a foundational layer for Africa's digital future, enabling businesses to reduce overhead, mitigate risk, and compete on a global stage.
          </p>
        </div>
        <Card className="bg-card/50 backdrop-blur-sm shadow-lg">
          <CardContent className="p-8">
            <h3 className="text-2xl font-semibold mb-6">Our Foundational Pillars</h3>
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
