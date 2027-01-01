"use client";

import { useState } from "react";
import type { RecordItem } from "@/lib/catalog";
import Navbar, { type CartEntry } from "./Navbar";
import HeroSection from "./HeroSection";
import TimelineSection from "./TimelineSection";
import CollectionsSection from "./CollectionsSection";
import FeaturedSection from "./FeaturedSection";
import ServicesSection from "./ServicesSection";
import VisitSection from "./VisitSection";
import Footer from "./Footer";

export default function StorefrontApp() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (item: RecordItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id ? { ...entry, qty: entry.qty + delta } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  };

  const handleRemove = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  return (
    <div className="min-h-screen bg-cream text-vinyl">
      <Navbar
        cart={cart}
        cartOpen={cartOpen}
        onCartOpenChange={setCartOpen}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onAddToCart={handleAddToCart}
      />
      <main>
        <HeroSection />
        <TimelineSection />
        <CollectionsSection />
        <FeaturedSection onAddToCart={handleAddToCart} />
        <ServicesSection />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
