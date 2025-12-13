import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navItems = [
    { href: '#services', label: 'Services' },
    { href: '#about', label: 'About' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-border/10 bg-background/50 backdrop-blur-sm">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <h3 className="text-lg font-bold">EzeeVerse</h3>
            <p className="mt-2 text-muted-foreground text-sm max-w-xs">
              Africa's Financial Operating System. Commerce, frictionless.
            </p>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-foreground">Navigation</h4>
                <ul className="mt-4 space-y-2">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Legal</h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border/10 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} EzeeVerse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
