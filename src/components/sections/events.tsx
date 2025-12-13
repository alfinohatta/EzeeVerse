import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    id: "event-1",
    title: "CryptoCon Africa 2024",
    date: "October 26, 2024",
    location: "Online",
    description: "Our CEO will be a keynote speaker, discussing the future of DeFi in African retail and how EzeeVerse is leading the charge in merchant adoption.",
  },
  {
    id: "event-2",
    title: "Ezeebit Merchant Workshop",
    date: "November 15, 2024",
    location: "Johannesburg, SA",
    description: "A free, hands-on workshop for new and existing merchants to master the Ezeebit platform, learn advanced features, and network with other business owners.",
  },
  {
    id: "event-3",
    title: "Cape Town Tech Week",
    date: "December 5, 2024",
    location: "Cape Town, SA",
    description: "Visit our booth at the largest tech expo in the Western Cape. Get a live demo of our ePOS system and meet the engineering team behind EzeeVerse.",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Community, Events & Workshops</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Connect with us, learn from experts, and network with the brightest minds in the African fintech and crypto space.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
              <Card key={event.id} className="bg-background flex flex-col">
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
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">Register Your Interest</Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
