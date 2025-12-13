import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: "service-pos",
    title: "In-Store ePOS",
    description: "Our state-of-the-art electronic Point-of-Sale (ePOS) platform allows your physical store to accept a wide range of cryptocurrencies and stablecoins as easily as a credit card.",
  },
  {
    id: "service-online",
    title: "Online Checkout",
    description: "Integrate our robust payment gateway into your website or app. Offer your online customers a secure and seamless way to pay with their preferred digital assets.",
  },
  {
    id: "service-settlement",
    title: "Stablecoin-to-Fiat Settlement",
    description: "Mitigate volatility risk with automatic conversion of stablecoins to your local fiat currency (e.g., ZAR), with funds settled to your bank account the next business day.",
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
            const image = PlaceHolderImages.find((img) => img.id === service.id);
            return (
              <Card key={service.id} className="flex flex-col">
                {image && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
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
