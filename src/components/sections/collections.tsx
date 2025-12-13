import { Card, CardContent } from "@/components/ui/card";
import { BitcoinIcon, EthereumIcon, TetherIcon } from '@/components/icons';


const supportedCurrencies = [
  { name: "Bitcoin (BTC)", description: "The world's most secure and liquid digital asset. Offer your customers the gold standard of cryptocurrency for high-value transactions and long-term settlement.", Icon: BitcoinIcon },
  { name: "Ethereum (ETH)", description: "The backbone of Web3 and DeFi. Accept ETH to tap into a vast ecosystem of smart contract users and the rapidly growing world of decentralized applications.", Icon: EthereumIcon },
  { name: "Tether (USDT)", description: "The leading US Dollar stablecoin. Provide a volatility-free payment option for customers who want the speed of crypto without the price fluctuations of other assets.", Icon: TetherIcon },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">A Curated Selection of Digital Assets</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We don't support every cryptocurrency, and that's by design. Our asset selection process prioritizes liquidity, security, and market adoption to ensure a frictionless checkout experience for your customers and uncompromising reliability for your settlements.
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
        <p className="text-center mt-10 text-muted-foreground italic">Our asset committee continually evaluates new Layer-1s and stablecoins that meet our stringent criteria for inclusion, focusing on assets with strong regulatory standing and deep liquidity pools.</p>
      </div>
    </section>
  );
}
