import { Button } from "@/components/ui/button";

export default function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Join the Vanguard of African FinTech</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We are a compact, high-impact team of engineers, designers, and financial experts obsessed with building the financial infrastructure of tomorrow. If you thrive on solving hard problems, believe in the power of decentralization, and want to build products that have a real-world impact on African economies, we want to hear from you.
          </p>
          <div className="mt-8">
            <Button size="lg">View Open Positions</Button>
          </div>
           <p className="mt-4 text-sm text-muted-foreground">
            We're currently hiring for Senior Backend Engineers (Rust/Go), DevOps Specialists (Kubernetes/AWS), and Product Managers with experience in payments.
          </p>
        </div>
      </div>
    </section>
  );
}
