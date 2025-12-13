import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: "testimonial-avatar-1",
    name: "Jabu Nkosi",
    title: "Owner, The Grind Coffee Co.",
    quote: "Switching on EzeeVerse at our three Cape Town locations was seamless. We instantly tapped into the international tourist market. Our revenue is up 15% month-on-month, and the T+1 settlement has completely transformed our cash flow management. It just works.",
    initials: "JN",
  },
  {
    id: "testimonial-avatar-2",
    name: "Aisha Patel",
    title: "Founder, Safari Supply Online",
    quote: "Our average ticket size is over R15,000. The 3.5% credit card fees were crippling. With EzeeVerse, our payment processing costs are down by more than half, and we've added an extra R250,000 to our bottom line this year alone from the savings. It's a game-changer.",
    initials: "AP",
  },
  {
    id: "testimonial-avatar-3",
    name: "David van der Merwe",
    title: "CFO, TechLogix SA (Pty) Ltd",
    quote: "We bill our international clients in crypto. The custom treasury solution from the EzeeVerse Enterprise team has been phenomenal. They provide us with dedicated support and a bespoke FX and settlement service that integrates directly with our ERP. They are a true strategic partner.",
    initials: "DV",
  },
  {
    id: "testimonial-avatar-4",
    name: "Sizwe Ndlovu",
    title: "Lead Developer, KasiKreativ Marketplace",
    quote: "The EzeeVerse API is one of the cleanest I've ever worked with. The documentation is superb, the sandbox environment is robust, and we were able to fully integrate crypto payouts for our artists in less than a week. Their developer support is top-notch.",
    initials: "SN",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-transparent">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Trusted by Africa's Most Innovative Companies</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Our merchants are our best advocates. We are proud to be the engine of growth for businesses across South Africa, from bustling cafes to high-growth e-commerce platforms and beyond. Here are their stories.
          </p>
        </div>

        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-6xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm shadow-lg">
                    <CardContent className="p-6 flex-grow">
                      <blockquote className="italic text-foreground/90 border-l-4 border-primary pl-4 py-2">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                    <div className="p-6 pt-2 bg-secondary/50 rounded-b-lg mt-auto">
                      <div className="flex items-center">
                        <div className="h-12 w-12 mr-4 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-lg">
                          {testimonial.initials}
                        </div>
                        <div>
                          <p className="font-semibold text-base">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-[-2.5rem]" />
          <CarouselNext className="mr-[-2.5rem]" />
        </Carousel>
      </div>
    </section>
  );
}
