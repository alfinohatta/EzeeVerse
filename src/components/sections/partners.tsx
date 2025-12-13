export default function PartnersSection() {
  const partners = [
    { name: "PayFast", description: "Our primary fiat gateway partner in South Africa." },
    { name: "Shopify", description: "Seamless integration for the world's leading e-commerce platform." },
    { name: "Chainalysis", description: "Ensuring compliance and security with industry-leading blockchain analytics." },
    { name: "WooCommerce", description: "Powering crypto payments for millions of WordPress stores." },
  ]
  return (
    <section id="partners" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline">Ecosystem & Integration Partners</h2>
          <p className="mt-2 text-muted-foreground">We collaborate with industry leaders to provide a robust and seamless experience.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center">
          {partners.map((partner) => (
              <div key={partner.name} className="flex flex-col justify-center items-center">
                <p className="text-xl font-semibold text-foreground">{partner.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{partner.description}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
