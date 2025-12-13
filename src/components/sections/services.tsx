import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, ShoppingCart, Monitor, Banknote } from "lucide-react";

const services = [
  {
    id: "service-pos",
    title: "In-Store ePOS",
    description: "Our state-of-the-art electronic Point-of-Sale (ePOS) platform allows your physical store to accept a wide range of cryptocurrencies and stablecoins as easily as a credit card.",
    Icon: ShoppingCart,
  },
  {
    id: "service-online",
    title: "Online Checkout",
    description: "Integrate our robust payment gateway into your website or app. Offer your online customers a secure and seamless way to pay with their preferred digital assets.",
    Icon: Monitor,
  },
  {
    id: "service-settlement",
    title: "Stablecoin-to-Fiat Settlement",
    description: "Mitigate volatility risk with automatic conversion of stablecoins to your local fiat currency (e.g., ZAR), with funds settled to your bank account the next business day.",
    Icon: Banknote,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Core Services</h2>
          <p className="mt-4 text-lg text-foreground/80">
            A complete suite of tools to bring your business into the future of finance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            return (
              <Card key={service.id} className="flex flex-col text-center items-center">
                <CardHeader>
                    <div className="bg-primary/10 p-4 rounded-full">
                        <service.Icon className="h-8 w-8 text-primary" />
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle className="mb-2">{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                   <a href="#contact" className="font-semibold text-primary hover:underline flex items-center">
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
