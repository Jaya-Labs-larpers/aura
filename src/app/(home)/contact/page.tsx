import type { Metadata } from "next";
import { ContactEnquiry } from "@/components/features/contact/ContactEnquiry";
import { Footer } from "@/components/layout/Footer";
import { ContactSplit } from "@/components/sections/ContactSplit";
import { JoinTeam } from "@/components/sections/JoinTeam";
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
      {/* Join the Team + footer share the last screen, like the reserve card on other pages. */}
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <JoinTeam />
        <Footer />
      </div>
    </>
  );
}
