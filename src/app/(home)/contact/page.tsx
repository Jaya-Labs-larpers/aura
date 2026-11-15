import type { Metadata } from "next";
import { GeneralEnquiry } from "@/components/features/contact/GeneralEnquiry";
import { Footer } from "@/components/layout/Footer";
import { ReserveCard } from "@/components/sections/Bands";
import { CONTACT_PAGE } from "@/content/pages";
import { HOME } from "@/content/home";

export const metadata: Metadata = {
  title: CONTACT_PAGE.hero.title,
  description: CONTACT_PAGE.hero.text,
};

export default function ContactPage() {
  return (
    <>
      <GeneralEnquiry />
      {/* Same trick as the main page: the reserve card + footer scroll up over the
          sticky hero/form above. md:min-h clears the solid header's height. */}
      <div className="flex flex-col md:min-h-[calc(100dvh-4rem)]">
        <ReserveCard {...HOME.reserve} />
        <Footer />
      </div>
    </>
  );
}
