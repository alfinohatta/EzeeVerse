export default function PartnersSection() {
  const partners = [
    "TechCorp",
    "FinSolutions",
    "RetailKing",
    "eComPros",
  ]
  return (
    <section id="partners" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline">Our Trusted Partners</h2>
          <p className="mt-2 text-muted-foreground">We are proud to collaborate with industry leaders.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partners.map((partner) => (
              <div key={partner} className="flex justify-center">
                <p className="text-xl font-semibold text-muted-foreground">{partner}</p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
