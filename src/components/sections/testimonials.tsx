import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: "testimonial-avatar-1",
    name: "Jabu Nkosi",
    title: "Owner, Cape Town Cafe",
    quote: "EzeeVerse was a game-changer. We started accepting crypto payments within an hour, and our international tourist customers absolutely love the convenience. The next-day ZAR payouts are reliable and fantastic for cash flow.",
    initials: "JN",
  },
  {
    id: "testimonial-avatar-2",
    name: "Aisha Patel",
    title: "Founder, Urban Style Online",
    quote: "Integrating Ezeebit's online checkout for our Shopify store was incredibly simple. Their low fees have noticeably improved our margins on high-value items. Highly recommended for any e-commerce store in SA.",
    initials: "AP",
  },
  {
    id: "testimonial-avatar-3",
    name: "David van der Merwe",
    title: "CFO, TechLogix SA",
    quote: "As an enterprise client, the custom integration and dedicated support from the EzeeVerse team have been exceptional. They provide a level of service that understands the needs of a large-scale business.",
    initials: "DV",
  },
  {
    id: "testimonial-avatar-4",
    name: "Thabo Mbeki",
    title: "FinTech Blogger, 'Crypto Chronicles'",
    quote: "Finally, a crypto payment solution that understands the African market. The platform is robust, the user experience is polished, and the guaranteed fiat settlement is the crucial feature that merchants have been waiting for.",
    initials: "TM",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Trusted by South African Businesses</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Don't just take our word for it. Here's what our merchants and partners have to say about their experience with EzeeVerse.
          </p>
        </div>

        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-5xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col bg-background">
                    <CardContent className="p-6 flex-grow">
                      <blockquote className="italic text-foreground/90 border-l-4 border-primary pl-4">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                    <div className="p-6 pt-0 bg-secondary/50 rounded-b-lg mt-auto">
                      <div className="flex items-center">
                        <div className="h-12 w-12 mr-4 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                          {testimonial.initials}
                        </div>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
