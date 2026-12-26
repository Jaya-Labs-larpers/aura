import type { Metadata } from "next";
import { BelowFold } from "@/components/features/menu/BelowFold";
import { MenuTabs } from "@/components/features/menu/MenuTabs";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { HOME } from "@/content/home";
import MENU from "@/content/menu.json";
import { MENU_PAGE } from "@/content/pages";

export const metadata: Metadata = {
  title: MENU_PAGE.title,
  description: MENU_PAGE.text,
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <MenuTabs title={MENU_PAGE.title} menus={MENU.menus} categories={MENU.categories} />
      {/* Reserve card + footer share the last screen, like the other pages. */}
      <BelowFold className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </BelowFold>
    </>
  );
}
