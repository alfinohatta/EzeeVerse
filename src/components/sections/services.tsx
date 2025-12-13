import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, ShoppingCart, Monitor, Banknote } from "lucide-react";

const services = [
  {
    id: "service-pos",
    title: "In-Person & Retail (ePOS)",
    description: "Transform your physical checkout with our state-of-the-art electronic Point-of-Sale solution. Our system generates a unique QR code for every sale, enabling customers to pay instantly from any mobile crypto wallet. It's designed for speed and simplicity, ensuring your cashiers can operate it with minimal training.",
    Icon: ShoppingCart,
  },
  {
    id: "service-online",
    title: "E-Commerce & Digital Payments",
    description: "Integrate crypto payments into your online business in minutes. Use our one-click plugins for major platforms like Shopify and WooCommerce for a no-code setup, or use our developer-centric REST API to build a completely bespoke, deeply integrated payment experience on your website or mobile application.",
    Icon: Monitor,
  },
  {
    id: "service-settlement",
    title: "Automated Treasury & Settlement",
    description: "This is our core innovation. We abstract away all the complexity and risk of handling cryptocurrency. Our platform provides guaranteed exchange rates and automatically converts your crypto earnings into fiat, paying out to your bank account the next business day. It's the power of crypto, with the predictability of cash.",
    Icon: Banknote,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">The Financial OS for Modern African Business</h2>
          <p className="mt-4 text-lg text-foreground/80">
            EzeeVerse provides a fully integrated suite of products designed to manage the entire transaction lifecycle. From the moment a customer decides to pay, to the moment the funds arrive in your bank account, we provide the robust infrastructure needed for your business to operate in the global digital economy.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            return (
              <Card key={service.id} className="flex flex-col text-center items-center bg-card/50 backdrop-blur-sm shadow-lg">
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
                    Discuss Integration <ArrowRight className="ml-2 h-4 w-4" />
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
