import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    id: "event-1",
    title: "Keynote: DeFi & The Future of African Retail",
    date: "October 26, 2024",
    location: "CryptoCon Africa (Online)",
    description: "Our CEO, Themba Khumalo, delivers a keynote on how decentralized finance will reshape African retail, and how EzeeVerse is building the practical tools to accelerate merchant adoption.",
  },
  {
    id: "event-2",
    title: "Ezeebit Merchant Masterclass",
    date: "November 15, 2024",
    location: "Workshop17, Johannesburg",
    description: "A free, hands-on workshop for new and existing merchants to master the EzeeVerse platform, explore advanced treasury features, and network with fellow business owners over coffee.",
  },
  {
    id: "event-3",
    title: "Live Demo Booth: Cape Town Tech Week",
    date: "December 5-7, 2024",
    location: "CTICC, Cape Town",
    description: "Visit our interactive booth at the largest tech expo in the Western Cape. Get a live demo of our new ePOS hardware and meet the core engineering team behind the EzeeVerse stack.",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Connecting the Community</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We believe in building in public. Connect with us at industry events, learn from our experts at our workshops, and join the conversation about the future of African commerce.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {events.map((event) => (
              <Card key={event.id} className="bg-secondary/30 flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <div className="flex flex-col sm:flex-row sm:items-center text-sm text-muted-foreground pt-2 gap-x-4 gap-y-1">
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
                  <Button variant="outline" className="w-full">Register Interest</Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
