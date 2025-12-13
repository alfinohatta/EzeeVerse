import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck, Gem } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tighter">
            <span className="text-primary">EzeeVerse:</span> The Future of African Commerce, Unlocked.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-foreground/80">
            We are building the definitive financial operating system for the next generation of African business. EzeeVerse empowers you to transcend traditional payment rails, connect with a global customer base, and manage digital assets with institutional-grade security.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#contact">Become a Merchant</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#services">Explore Our Platform</a>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center gap-4">
                <Zap className="h-8 w-8 text-primary" />
                <CardTitle>Global Transactions, Local Speed</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Utilize the power of decentralized networks for payment processing that is magnitudes faster and more cost-effective than legacy card systems. Settle global payments in seconds, not days.</CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center gap-4">
                <ShieldCheck className="h-8 w-8 text-primary" />
                <CardTitle>Eliminate Volatility Risk</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Our intelligent settlement engine protects you completely from crypto market fluctuations. Receive next-business-day payouts in ZAR, USD, or other currencies, directly to your bank account, guaranteed.</CardDescription>
            </CardContent>
          </Card>
          <Card className="bg-card/50 border-border/50">
            <CardHeader className="flex flex-row items-center gap-4">
                <Gem className="h-8 w-8 text-primary" />
                <CardTitle>Access the New Economy</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>Instantly connect with a rapidly growing, digitally-native customer demographic. By offering the payment options of the future, you position your business at the forefront of innovation and global commerce.</CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
