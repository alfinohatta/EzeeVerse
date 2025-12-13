"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CharacterCardProps = {
  characterId: string;
  title: string;
  description: string;
};

export function CharacterCard({ characterId, title, description }: CharacterCardProps) {
  const character = PlaceHolderImages.find((img) => img.id === characterId);

  return (
    <Card className="group relative overflow-hidden bg-card/50 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-sm">
      <CardHeader className="p-4">
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="aspect-[3/4] relative flex items-center justify-center bg-background/20 rounded-md overflow-hidden">
            {character && (
                <div className="text-center p-4">
                    <h3 className="text-2xl font-bold text-primary drop-shadow-[0_2px_4px_rgba(var(--primary-rgb),0.5)]">{character.description}</h3>
                    <p className="text-muted-foreground mt-2">{character.imageHint}</p>
                </div>
            )}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Note: This is a static placeholder. In a full implementation, this card would feature an interactive 3D model created with a library like Three.js.
        </p>
      </CardContent>
    </Card>
  );
}
