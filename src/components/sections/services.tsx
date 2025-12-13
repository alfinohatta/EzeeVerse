import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, ShoppingCart, Monitor, Banknote } from "lucide-react";

const services = [
  {
    id: "service-pos",
    title: "Physical Retail & ePOS",
    description: "Upgrade your in-store experience with our cutting-edge electronic Point-of-Sale. Our system generates dynamic QR codes for each transaction, allowing customers to pay with any supported cryptocurrency from their mobile wallet. It's cashier-friendly, settles instantly, and integrates with your existing inventory management.",
    Icon: ShoppingCart,
  },
  {
    id: "service-online",
    title: "Digital & E-Commerce",
    description: "From startups to enterprises, our suite of online payment tools has you covered. Use our pre-built plugins for platforms like Shopify and WooCommerce for a no-code setup, or leverage our powerful, well-documented API to craft a fully custom, branded payment experience on your website or mobile app.",
    Icon: Monitor,
  },
  {
    id: "service-settlement",
    title: "Treasury & Settlement",
    description: "Our core value proposition is removing complexity and risk. We handle the entire conversion process, providing guaranteed exchange rates at the time of transaction. Choose to receive ZAR, USD, or other major currencies, with automated payouts that arrive in your bank account the very next business day.",
    Icon: Banknote,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">The Complete Toolkit for Digital Asset Commerce</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse offers a vertically-integrated suite of products that manage the entire lifecycle of a digital currency transaction. From customer checkout to your bank account, we provide the infrastructure for your business to thrive in the new economy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            return (
              <Card key={service.id} className="flex flex-col text-center items-center bg-background">
                <CardHeader>
                    <div className="bg-primary/10 p-4 rounded-full">
                        <service.Icon className="h-8 w-8 text-primary" />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle className="mb-2 text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                   <a href="#contact" className="font-semibold text-primary hover:underline flex items-center justify-center">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                   </a>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
