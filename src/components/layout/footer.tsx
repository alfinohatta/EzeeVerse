import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/10 py-6 md:py-8 bg-background/50 backdrop-blur-sm">
      <div className="container flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} EzeeVerse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
