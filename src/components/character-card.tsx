"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CharacterCardProps = {
  characterId: string;
  title: string;
  description: string;
};

export function CharacterCard({ characterId, title, description }: CharacterCardProps) {
  const characterImage = PlaceHolderImages.find((img) => img.id === characterId);

  return (
    <Card className="group relative overflow-hidden bg-card/50 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
      <CardHeader className="p-4">
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {characterImage && (
          <div className="aspect-[3/4] relative">
            <Image
              src={characterImage.imageUrl}
              alt={characterImage.description}
              fill
              className="object-cover rounded-md transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={characterImage.imageHint}
            />
          </div>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          Note: This is a static placeholder. In a full implementation, this card would feature an interactive 3D model created with a library like Three.js.
        </p>
      </CardContent>
    </Card>
  );
}
