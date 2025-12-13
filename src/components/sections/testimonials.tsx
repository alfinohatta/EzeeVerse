import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    id: "testimonial-avatar-1",
    name: "Jabu Nkosi",
    title: "Owner, The Grind Coffee Co.",
    quote: "Adopting EzeeVerse at our Cape Town cafes was a revelation. We tap into the tourist market effortlessly. The best part? Seeing crypto sales from the day appear as ZAR in our bank account the next morning without fail. It's magic for our cash flow.",
    initials: "JN",
  },
  {
    id: "testimonial-avatar-2",
    name: "Aisha Patel",
    title: "Founder, Safari Supply Online",
    quote: "The WooCommerce plugin was a 15-minute setup. We saw our first BTC sale the same day. For our high-ticket items, the 1.5% fee is a massive saving over credit cards. It's a no-brainer for any serious e-commerce business in SA.",
    initials: "AP",
  },
  {
    id: "testimonial-avatar-3",
    name: "David van der Merwe",
    title: "CFO, TechLogix SA (Pty) Ltd",
    quote: "The EzeeVerse team's enterprise support is in a different league. They provided a custom API for our billing system and a dedicated treasury solution for handling multi-currency settlements. They're not just a vendor; they're a true technology partner.",
    initials: "DV",
  },
  {
    id: "testimonial-avatar-4",
    name: "Sizwe Ndlovu",
    title: "Lead Developer, KasiKreativ Marketplace",
    quote: "As a platform for local artists, transaction fees are everything. EzeeVerse allows us to pay our creators faster and with lower overheads. Their API is clean, the documentation is excellent, and their sandbox made testing a breeze.",
    initials: "SN",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Powering Growth for African Innovators</h2>
          <p className="mt-4 text-lg text-foreground/80">
            From local cafes to national e-commerce platforms, our merchants are our greatest advocates. Here's how EzeeVerse is changing the way they do business.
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
                  <Card className="h-full flex flex-col bg-secondary/30">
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
