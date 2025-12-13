import { Button } from "@/components/ui/button";

export default function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-transparent">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Build the Future of African Finance</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We are a purpose-driven collective of first-principles thinkers, engineers, and financial architects. We're obsessed with solving the continent's most challenging financial friction points. If you are intellectually curious, thrive in high-autonomy environments, and are driven to build systems that empower millions, we are looking for you.
          </p>
          <div className="mt-8">
            <Button size="lg" className="shadow-lg shadow-primary/20">Explore Our Open Roles</Button>
          </div>
           <p className="mt-4 text-sm text-muted-foreground">
            We have immediate openings for Principal Software Engineers (Go/Rust/TypeScript), Senior SREs (Kubernetes, GCP/AWS), and Product Leaders with a background in cross-border payments or financial services.
          </p>
        </div>
      </div>
    </section>
  );
}
