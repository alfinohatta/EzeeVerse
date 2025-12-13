import { Card, CardContent } from "@/components/ui/card";
import { BitcoinIcon, EthereumIcon, TetherIcon } from '@/components/icons';


const supportedCurrencies = [
  { name: "Bitcoin (BTC)", description: "The original and most recognized cryptocurrency, offering unparalleled security and brand recognition.", Icon: BitcoinIcon },
  { name: "Ethereum (ETH)", description: "The foundation of decentralized finance (DeFi) and NFTs, bringing smart contract functionality to your payments.", Icon: EthereumIcon },
  { name: "Tether (USDT)", description: "A price-stable currency pegged to the US Dollar, perfect for customers who want to transact without volatility.", Icon: TetherIcon },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Accept a Universe of Digital Assets</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We strategically support a curated selection of the most liquid, secure, and widely-adopted digital assets. This ensures a seamless experience for your customers and reliable settlement for your business.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportedCurrencies.map(({ name, description, Icon }) => (
            <Card key={name} className="bg-secondary/30 text-center p-6 transition-all hover:shadow-primary/10 hover:shadow-lg hover:-translate-y-1">
              <CardContent className="flex flex-col items-center justify-center p-0">
                <Icon className="h-20 w-20" />
                <h3 className="mt-4 text-2xl font-semibold">{name}</h3>
                <p className="mt-2 text-muted-foreground flex-grow">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center mt-10 text-muted-foreground italic">We are continuously evaluating and adding new assets, including other major stablecoins and Layer-1 tokens, based on regulatory guidance and market demand.</p>
      </div>
    </section>
  );
}
