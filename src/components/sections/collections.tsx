import { Card, CardContent } from "@/components/ui/card";
import { BitcoinIcon, EthereumIcon, TetherIcon } from '@/components/icons';


const supportedCurrencies = [
  { name: "Bitcoin", ticker: "BTC", Icon: BitcoinIcon },
  { name: "Ethereum", ticker: "ETH", Icon: EthereumIcon },
  { name: "Tether", ticker: "USDT", Icon: TetherIcon },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Accept a Universe of Currencies</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Our platform supports the most popular and trusted digital assets, giving your customers the flexibility they demand. We are constantly expanding our support for new and emerging cryptocurrencies and stablecoins.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {supportedCurrencies.map(({ name, ticker, Icon }) => (
            <Card key={name} className="bg-background text-center p-6 transition-all hover:scale-105 hover:shadow-lg">
              <CardContent className="flex flex-col items-center justify-center p-0">
                <Icon className="h-20 w-20" />
                <h3 className="mt-4 text-2xl font-semibold">{name}</h3>
                <p className="text-muted-foreground">{ticker}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-muted-foreground">We also support Solana, USDC, and other popular assets. More coming soon!</p>
      </div>
    </section>
  );
}
