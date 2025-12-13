import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tighter text-primary">
            Welcome to EzeeVerse
          </h1>
          <p className="mt-4 text-lg md:text-xl text-foreground/80">
            Bridging crypto-native assets and everyday commerce for African merchants. Experience the future of payments with our seamless, low-fee, and compliant infrastructure.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#services">Explore Services</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Get Started</a>
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
                <CardTitle>ePOS Payments</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Accept crypto in-store with our intuitive Point-of-Sale system.</CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>Online Checkout</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Integrate crypto payments into your e-commerce platform effortlessly.</CardDescription>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle>Fast Fiat Settlement</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Receive next-business-day payouts in ZAR directly to your bank account.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
