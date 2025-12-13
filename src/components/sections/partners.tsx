export default function PartnersSection() {
  const partners = [
    { name: "PayFast", description: "Our primary fiat gateway partner, enabling secure and reliable ZAR payouts to any South African bank." },
    { name: "Shopify", description: "Empowering hundreds of thousands of merchants with our seamless one-click app integration for e-commerce." },
    { name: "Chainalysis", description: "Ensuring institutional-grade compliance and security with industry-leading blockchain analytics and AML tools." },
    { name: "WooCommerce", description: "Bringing the power of crypto payments to the world's most popular open-source e-commerce platform." },
  ]
  return (
    <section id="partners" className="py-16 md:py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">A Foundation of Trusted Partnerships</h2>
          <p className="mt-4 text-lg text-foreground/80">
            A robust payment network is built on strong alliances. We collaborate with best-in-class technology and finance leaders to ensure our platform is secure, compliant, and seamlessly integrated into the tools you already use.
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
