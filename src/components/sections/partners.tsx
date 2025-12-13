export default function PartnersSection() {
  const partners = [
    { name: "PayFast", description: "As our primary fiat off-ramp partner in South Africa, PayFast ensures your converted funds are paid out securely and reliably to any bank in the country." },
    { name: "Shopify", description: "Our certified Shopify App allows hundreds of thousands of e-commerce stores to integrate EzeeVerse with a single click, no code required." },
    { name: "Chainalysis", description: "We leverage Chainalysis's industry-leading blockchain intelligence platform for real-time transaction monitoring, ensuring full AML/CFT compliance." },
    { name: "WooCommerce", description: "Our official plugin brings secure, volatility-free crypto payments to the millions of businesses built on the world's most popular open-source e-commerce platform." },
  ]
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">An Ecosystem Built on Trust</h2>
          <p className="mt-4 text-lg text-foreground/80">
            A world-class payment network cannot be built in a silo. We forge deep, strategic alliances with best-in-class technology and finance providers to guarantee security, compliance, and seamless integration into the commercial tools you already depend on.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 items-start text-center">
          {partners.map((partner) => (
              <div key={partner.name} className="flex flex-col justify-center items-center">
                <p className="text-2xl font-semibold text-foreground h-16 flex items-center">{partner.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{partner.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
