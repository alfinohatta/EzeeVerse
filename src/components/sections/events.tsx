import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    id: "event-1",
    title: "CryptoCon Africa 2024",
    date: "October 26, 2024",
    location: "Online",
    description: "Join us as we discuss the future of crypto adoption in retail at the continent's largest digital asset conference.",
  },
  {
    id: "event-2",
    title: "Ezeebit Merchant Workshop",
    date: "November 15, 2024",
    location: "Johannesburg, SA",
    description: "A hands-on workshop for new and existing merchants to maximize their use of the Ezeebit platform.",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Events & Workshops</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Connect with us and the community at our upcoming events.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event) => {
            const image = PlaceHolderImages.find((img) => img.id === event.id);
            return (
              <Card key={event.id} className="bg-background">
                {image && (
                  <div className="relative h-56 w-full">
                    <Image
                      src={image.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover rounded-t-lg"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground pt-2 gap-4">
                    <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2" /> {event.date}
                    </div>
                    <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" /> {event.location}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">Learn More</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
