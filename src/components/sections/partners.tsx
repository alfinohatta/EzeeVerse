import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const partnerIds = [
  "partner-logo-1",
  "partner-logo-2",
  "partner-logo-3",
  "partner-logo-4",
];

export default function PartnersSection() {
  return (
    <section id="partners" className="py-16 md:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-bold font-headline">Our Trusted Partners</h2>
          <p className="mt-2 text-muted-foreground">We are proud to collaborate with industry leaders.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
          {partnerIds.map((id) => {
            const image = PlaceHolderImages.find((img) => img.id === id);
            if (!image) return null;
            return (
              <div key={id} className="flex justify-center">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  width={200}
                  height={100}
                  className="object-contain"
                  data-ai-hint={image.imageHint}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
