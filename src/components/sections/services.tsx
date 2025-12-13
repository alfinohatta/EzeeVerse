import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, ShoppingCart, Monitor, Banknote } from "lucide-react";

const services = [
  {
    id: "service-pos",
    title: "In-Store ePOS System",
    description: "Our state-of-the-art electronic Point-of-Sale (ePOS) platform allows your physical retail store to accept crypto as easily as a credit card. QR-code based, fast, and intuitive for cashiers and customers alike.",
    Icon: ShoppingCart,
  },
  {
    id: "service-online",
    title: "E-Commerce Gateway",
    description: "Integrate our robust payment gateway into your website or app with simple plugins for Shopify, WooCommerce, and more, or use our comprehensive API for a custom checkout experience.",
    Icon: Monitor,
  },
  {
    id: "service-settlement",
    title: "Guaranteed Fiat Settlement",
    description: "Eliminate volatility risk completely. We instantly convert crypto and stablecoin payments to your local fiat currency (ZAR), with funds guaranteed and settled to your bank account the next business day.",
    Icon: Banknote,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">A Unified Platform for Digital Commerce</h2>
          <p className="mt-4 text-lg text-foreground/80">
            From checkout to settlement, we provide a complete suite of tools to bring your business into the future of finance, securely and efficiently.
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
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                   <a href="#contact" className="font-semibold text-primary hover:underline flex items-center justify-center">
                    Request a Demo <ArrowRight className="ml-2 h-4 w-4" />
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
