import { Button } from "@/components/ui/button";

export default function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Join Our Mission</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We're a passionate team building the future of finance in Africa. If you're excited by innovation and want to make a real-world impact, we'd love to hear from you.
          </p>
          <div className="mt-8">
            <Button size="lg">View Open Positions</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
