import { CharacterCard } from '@/components/character-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CollectionsSection() {
  const characters = PlaceHolderImages;

  return (
    <section id="collections" className="py-16 md:py-24 bg-transparent">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">A Curated Selection of Digital Assets</h2>
          <p className="mt-4 text-lg text-foreground/80">
            We don't support every cryptocurrency, and that's by design. Our asset selection process prioritizes liquidity, security, and market adoption to ensure a frictionless checkout experience for your customers and uncompromising reliability for your settlements.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              characterId={character.id}
              title={character.description}
              description={`A representation of ${character.description}`}
            />
          ))}
        </div>
        <p className="text-center mt-10 text-muted-foreground italic">Our asset committee continually evaluates new Layer-1s and stablecoins that meet our stringent criteria for inclusion, focusing on assets with strong regulatory standing and deep liquidity pools.</p>
      </div>
    </section>
  );
}
