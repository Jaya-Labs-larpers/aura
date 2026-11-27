import type { Metadata } from "next";
import { ContactEnquiry } from "@/components/features/contact/ContactEnquiry";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { ContactSplit } from "@/components/sections/ContactSplit";
import { JoinTeam } from "@/components/sections/JoinTeam";
import { HOME } from "@/content/home";
import { CONTACT_PAGE } from "@/content/pages";

export const metadata: Metadata = {
  title: CONTACT_PAGE.meta.title,
  description: CONTACT_PAGE.meta.description,
};

export default function ContactPage() {
  return (
    <>
      <ContactSplit />
      <ContactEnquiry />
      <JoinTeam />
      {/* Reserve card + footer share the last screen, like the other pages. */}
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </div>
    </>
  );
}
