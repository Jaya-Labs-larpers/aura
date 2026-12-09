import Link from "next/link";
import { CONTACT, HOURS, NAV, SITE, SOCIALS } from "@/content/site";
import { SocialIcon } from "@/components/ui/Icons";
import { LeafTone, PlateLeaf } from "@/components/ui/LeafMotif";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Footer sits on the same glaze ground as "Why AURA" (Story), with tonal
 * leaves at the edges and a leaf watermark centered behind the columns.
 * Sits above Location (sticky) in z-order so it slides up over that photo as
 * the page reaches bottom.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 flex min-h-dvh flex-col overflow-hidden bg-glaze text-ink md:min-h-0 md:flex-1">
      <LeafTone clear="radial-gradient(ellipse 52% 62% at 50% 46%, transparent 35%, #000 92%)" />
      <PlateLeaf
        sizes="42vmin"
        className="absolute top-1/2 left-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 opacity-20 mix-blend-multiply"
      />
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pt-20 pb-10 md:px-8 md:pt-5 md:pb-2">
        <div className="grid justify-items-center gap-14 text-center md:grid-cols-[1.3fr_1fr_0.9fr] md:justify-items-start md:gap-x-20 md:gap-y-3 md:text-left">
          <Reveal immediate>
            <FooterHeading>Our Story</FooterHeading>
            {SITE.footerParagraphs.map((paragraph, i) => (
              <p
                key={paragraph}
                className={`max-w-[38ch] text-[13px] leading-[1.6] text-rim/80 ${i === 0 ? "" : "mt-5"}`}
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal immediate className="text-[15px]">
            <FooterHeading>Visit</FooterHeading>
            <address className="not-italic">
              {CONTACT.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={CONTACT.googleMaps} target="_blank" rel="noreferrer" className="mt-3 inline-block underline underline-offset-4">
              Directions
            </a>

            <div className="mt-8">
              <FooterHeading>Opening Hours</FooterHeading>
              <dl className="space-y-2">
                {HOURS.map((row) => (
                  <div key={row.label}>
                    <dt className="opacity-60">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal immediate className="text-[15px]">
            <FooterHeading>Contact</FooterHeading>
            <p>
              <a href={`mailto:${CONTACT.email}`} className="break-all">
                {CONTACT.email}
              </a>
            </p>
            <p>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </p>
            <p>
              <a href={CONTACT.phoneAltHref}>{CONTACT.phoneAlt}</a>
            </p>
            <p className="mt-6 text-[11px] font-semibold tracking-[0.28em] uppercase opacity-70">Follow Us on Social Media</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-4 md:justify-start">
              {SOCIALS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-glaze"
                  >
                    <SocialIcon name={social.icon} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-auto flex flex-col items-center gap-4 border-t border-ink/15 pt-6 text-center text-xs opacity-60 md:mt-3 md:flex-row md:items-center md:justify-between md:pt-2 md:text-left">
          <p>
            © {year} {SITE.name} {SITE.location}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-start">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-block py-2 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 text-[11px] font-semibold tracking-[0.28em] uppercase opacity-70 md:mb-2">{children}</h2>;
}
