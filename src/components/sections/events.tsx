import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    id: "event-1",
    title: "Keynote: 'Beyond the Hype: DeFi's Real-World Utility in African Retail'",
    date: "October 26, 2024",
    location: "CryptoCon Africa Main Stage (Online)",
    description: "Our CEO, Themba Khumalo, will cut through the noise to deliver a data-driven keynote on how decentralized finance is already solving real-world problems for African merchants, showcasing exclusive EzeeVerse case studies.",
  },
  {
    id: "event-2",
    title: "EzeeVerse Merchant Masterclass: From Onboarding to Optimization",
    date: "November 15, 2024",
    location: "Workshop17 Firestation, Johannesburg",
    description: "This is a free, intensive workshop for new and existing merchants. Go from zero to hero on the EzeeVerse platform, learn advanced treasury management techniques, and network with other forward-thinking business owners.",
  },
  {
    id: "event-3",
    title: "Live Tech Demo: The EzeeVerse ePOS and API in Action",
    date: "December 5-7, 2024",
    location: "CTICC, Cape Town (Cape Town Tech Week)",
    description: "Come and meet the architects of EzeeVerse. Our core engineering team will be on hand for live, interactive demos of our new ePOS hardware and a deep dive into our powerful REST API. See the future of payments, live.",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-transparent">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Join the Conversation</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We're not just building a product; we're cultivating an ecosystem. Connect with us at industry-leading events, gain hands-on knowledge at our exclusive workshops, and be part of the dialogue shaping the future of African commerce.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {events.map((event) => (
              <Card key={event.id} className="bg-card/50 backdrop-blur-sm flex flex-col shadow-lg">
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
                  <Button variant="outline" className="w-full">Request More Information</Button>
                </CardFooter>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
