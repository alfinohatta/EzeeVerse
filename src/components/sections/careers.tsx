import { Button } from "@/components/ui/button";

export default function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Build the Future With Us</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We're a team of innovators, builders, and dreamers passionate about decentralizing finance and empowering businesses across Africa. If you are driven by complex challenges and want to make a tangible impact on the future of commerce, your journey starts here.
          </p>
          <div className="mt-8">
            <Button size="lg">Explore Engineering & Product Roles</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
