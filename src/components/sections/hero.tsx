import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Gem } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tighter text-primary">
            The Operating System for African Crypto Commerce
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80">
            EzeeVerse provides merchants with a complete toolkit to accept cryptocurrency payments, manage digital assets, and receive fiat payouts seamlessly. Welcome to the future of payments.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#pricing">View Pricing</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Contact Sales</a>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <Zap className="h-8 w-8 text-primary" />
                <CardTitle>Instant Transactions</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Leverage blockchain technology for payment processing that is faster and cheaper than traditional card networks.</CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle>Risk-Free Settlement</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Receive next-business-day payouts in ZAR directly to your bank account, fully insulated from crypto market volatility.</CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
                <Gem className="h-8 w-8 text-primary" />
                <CardTitle>Tap Into New Markets</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Attract a global, digitally-native customer base by offering the payment options they prefer and trust.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
