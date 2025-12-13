import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Gem } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-28 bg-transparent">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tighter">
            <span className="text-primary">EzeeVerse:</span> Africa's Financial Operating System.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/80">
            We provide the infrastructure for the next generation of African enterprise. EzeeVerse enables you to bypass antiquated payment systems, engage a global customer base, and leverage digital assets with institutional-grade security and compliance. This is commerce, frictionless.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild className="shadow-lg shadow-primary/20">
              <a href="#contact">Request a Demo</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#services">Explore the Platform</a>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4">
                <Zap className="h-8 w-8 text-primary" />
                <CardTitle>Instant, Global Payments</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Accept payments from anywhere in the world in seconds. Our system leverages the speed of decentralized ledgers to bypass slow, expensive correspondent banking networks, radically reducing settlement times.</CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle>Zero Volatility, Guaranteed</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Our core innovation is the 'Volatility Shield'. We instantly convert crypto payments to your chosen fiat currency at the moment of transaction, completely insulating your business from market swings. You receive the exact amount you charge, every time.</CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4">
                <Gem className="h-8 w-8 text-primary" />
                <CardTitle>Unlock the Global Digital Economy</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Seamlessly connect with a fast-growing international demographic of digitally-native consumers. By offering their preferred payment methods, you signal that your business is modern, global, and ready for the future.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
