export default function PartnersSection() {
  const partners = [
    { name: "PAYFAST", description: "Our primary fiat off-ramp partner in South Africa, ensuring secure and reliable payouts to any bank in the country." },
    { name: "Shopify", description: "Our certified app allows hundreds of thousands of e-commerce stores to integrate EzeeVerse with a single click, no code required." },
    { name: "CHAINALYSIS", description: "Leveraging their industry-leading blockchain intelligence for real-time transaction monitoring, ensuring full AML/CFT compliance." },
    { name: "WooCommerce", description: "Our official plugin brings secure, volatility-free crypto payments to millions of businesses on the world's most popular open-source e-commerce platform." },
    { name: "Google", description: "As a Google Cloud Partner, we leverage their cutting-edge infrastructure to deliver a secure, scalable, and highly available platform." },
    { name: "Stripe", description: "Our collaboration with Stripe enables sophisticated global payout solutions and access to their extensive financial infrastructure network for future product expansions." },
  ];

  return (
    <section id="partners" className="py-16 md:py-24 bg-gradient-to-b from-secondary to-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">An Ecosystem Built On Trust</h2>
          <p className="mt-4 text-lg text-foreground/80">
            A world-class payment network cannot be built in a silo. We forge deep, strategic alliances with best-in-class technology and finance providers to guarantee security, compliance, and seamless integration into the commercial tools you already depend on.
          </p>
        </div>
      </div>

      <div className="relative mt-16">
        <div
          className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-secondary to-transparent z-10"
        />
        <div
          className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-secondary to-transparent z-10"
        />
        <div className="w-full overflow-x-auto py-8 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <div className="relative w-max flex items-center gap-16 md:gap-24 px-16 md:px-24">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border/40 -translate-y-1/2 -z-10"></div>
                <div className="absolute top-1/2 left-0 w-full h-1 bg-border/20 -translate-y-1/2 -z-10 blur-sm"></div>
                {partners.map((partner, index) => (
                    <div key={partner.name} className="flex-shrink-0 text-center group">
                        <div className="text-2xl md:text-3xl font-extrabold tracking-widest text-foreground/70 transition-all duration-300 group-hover:text-primary group-hover:scale-110">
                            {partner.name}
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 p-4 bg-popover border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-300 z-20">
                            <p className="text-sm text-popover-foreground">{partner.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
