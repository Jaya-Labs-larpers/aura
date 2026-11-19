import { ContactAccordion } from "@/components/features/contact/ContactAccordion";
import { Placeholder } from "@/components/ui/Placeholder";
import { CONTACT_PAGE } from "@/content/pages";

/**
 * Contact page screen 1, Amazónico's "Find us" split: a full-height photo
 * beside a jungle accordion, the fixed header transparent over both. Static
 * layout — the accordion (client) is the only interactive piece.
 */
export function ContactSplit() {
  return (
    <section className="relative grid min-h-svh overflow-hidden text-cream md:grid-cols-2">
      <div className="relative aspect-[26/21] md:aspect-auto">
        <Placeholder slot={CONTACT_PAGE.hero.slot} className="absolute inset-0" />
      </div>
      <div className="relative flex flex-col bg-jungle px-5 py-10 md:items-center md:justify-center md:px-8 md:py-24">
        <div className="ground" />
        <div className="relative w-full max-w-[22rem]">
          <h1 className="sr-only">Contact AURA</h1>
          <ContactAccordion items={CONTACT_PAGE.findUs} />
        </div>
      </div>
    </section>
  );
}
