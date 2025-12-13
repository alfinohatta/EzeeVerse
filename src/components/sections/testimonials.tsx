import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    id: "testimonial-avatar-1",
    name: "Jabu Nkosi",
    title: "Owner, Cape Town Cafe",
    quote: "Ezeebit was a game-changer for us. We started accepting crypto payments within an hour, and our international customers love it. The next-day ZAR payouts are fantastic.",
  },
  {
    id: "testimonial-avatar-2",
    name: "Aisha Patel",
    title: "Founder, Urban Style Online",
    quote: "Integrating Ezeebit's online checkout was incredibly simple. Their low fees have noticeably improved our margins. Highly recommended for any e-commerce store in SA.",
  },
  {
    id: "testimonial-avatar-3",
    name: "Thabo Mbeki",
    title: "Tech Blogger",
    quote: "Finally, a crypto payment solution that understands the African market. The platform is robust, user-friendly, and the fiat settlement is a crucial feature for merchants.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Loved by Merchants</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Don't just take our word for it. Here's what our partners have to say.
          </p>
        </div>

        <Carousel
          opts={{ align: "start", loop: true }}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => {
              const image = PlaceHolderImages.find((img) => img.id === testimonial.id);
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="h-full flex flex-col bg-background">
                      <CardContent className="p-6 flex-grow">
                        <p className="italic text-foreground/90">"{testimonial.quote}"</p>
                      </CardContent>
                      <div className="p-6 pt-0 bg-secondary/50 rounded-b-lg mt-auto">
                        <div className="flex items-center">
                            {image && (
                                <Avatar className="h-12 w-12 mr-4">
                                    <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
