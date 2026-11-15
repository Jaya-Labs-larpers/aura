import { Eyebrow } from "@/components/ui/Buttons";
import { PinIcon } from "@/components/ui/Icons";
import { Reveal, RevealText } from "@/components/ui/Reveal";

interface Pin {
  label: string;
  sub: string;
  x: number;
  y: number;
}

interface SourceMapProps {
  eyebrow: string;
  title: string;
  caption: string;
  pins: Pin[];
  lake: { label: string; x: number; y: number };
}

// Cambodia locator map, drawn full-bleed on a 1000x860 canvas: the country
// silhouette (Dangrek escarpment north, Ratanakiri/Mondulkiri bulge east,
// Mekong Delta point south, Cardamom/Elephant range southwest), the Tonle
// Sap lake and its river system, and neighbouring countries ghosted in the
// margin for orientation.
const CAMBODIA =
  "M380,120 L520,105 L650,115 L700,150 L760,130 L820,200 L860,290 L830,380 L800,480 L780,580 L760,670 L720,750 L660,800 L600,810 L540,790 L480,775 L430,755 L390,720 L360,660 L330,580 L310,480 L300,380 L320,280 L350,180 Z";

const TONLE_SAP = "M470,310 L540,295 L600,330 L630,390 L615,450 L560,475 L505,460 L470,400 Z";

const MEKONG = "M700,150 L695,300 L685,450 L680,600 L670,680 L630,750 L600,810";
const BASSAC = "M680,600 L650,670 L620,750 L580,810";
const TONLE_SAP_RIVER = "M615,450 L680,600";
const ROUTE = "M525,460 L600,440 L650,600";

const PROVINCE_BORDERS = [
  "M650,115 L630,290 L590,400",
  "M520,105 L500,240 L520,380",
  "M820,200 L770,320 L720,410",
  "M310,480 L420,490 L520,480",
  "M720,750 L600,710 L480,710",
];

const KAMPONG_CHHNANG = "M500,425 L560,415 L600,440 L605,475 L580,505 L535,510 L495,490 L485,450 Z";

const NEIGHBOURS = [
  { label: "Thailand", x: 180, y: 110 },
  { label: "Laos", x: 780, y: 60 },
  { label: "Vietnam", x: 930, y: 400 },
  { label: "Gulf of Thailand", x: 190, y: 680 },
];

/** Compass mark, top right: a plain northward arrow over a tick. */
function Compass() {
  return (
    <g transform="translate(940, 110)" className="text-ink/40">
      <path d="M0,-22 L7,-2 L0,-7 L-7,-2 Z" className="fill-ink/50" />
      <line x1="0" y1="0" x2="0" y2="16" className="stroke-ink/30" strokeWidth="1.5" />
      <text y="32" textAnchor="middle" className="fill-ink/50 font-sans text-[12px] font-medium tracking-[0.1em]">
        N
      </text>
    </g>
  );
}

/** Full-bleed locator map: farm in Kampong Chhnang, river down to AURA in Phnom Penh. */
export function SourceMap({ eyebrow, title, caption, pins, lake }: SourceMapProps) {
  return (
    <section className="relative z-10 overflow-hidden bg-ivory py-24 text-center text-ink md:py-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 md:px-8">
        <Reveal variant="fade" immediate>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <RevealText text={title} immediate className="mt-3 font-display text-3xl leading-[1.1] md:text-5xl" />
        <Reveal delay={200} immediate>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/70 md:text-base">{caption}</p>
        </Reveal>
      </div>

      <Reveal delay={300} immediate className="relative left-1/2 mt-14 w-screen -translate-x-1/2 md:mt-20">
        <div className="relative h-[62vh] min-h-[460px] w-full md:h-[86vh] md:min-h-[620px]">
          <svg
            viewBox="0 0 1000 860"
            preserveAspectRatio="xMidYMid meet"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="Map of Cambodia showing the Tonle Sap lake and river, Kampong Chhnang province and Phnom Penh"
          >
            <rect x="0" y="0" width="1000" height="860" className="fill-ink/6" />

            <path d={CAMBODIA} className="fill-sand stroke-ink/20" strokeWidth="2" strokeLinejoin="round" />
            {PROVINCE_BORDERS.map((d) => (
              <path key={d} d={d} fill="none" className="stroke-ink/10" strokeWidth="1.25" />
            ))}

            <path d={TONLE_SAP} className="fill-forest/55 stroke-forest/70" strokeWidth="1.5" strokeLinejoin="round" />
            <path d={MEKONG} fill="none" className="stroke-forest/70" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d={BASSAC} fill="none" className="stroke-forest/70" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d={TONLE_SAP_RIVER} fill="none" className="stroke-forest/70" strokeWidth="3" strokeLinecap="round" />

            <path d={KAMPONG_CHHNANG} className="fill-bloom/75 stroke-bloom" strokeWidth="2" strokeLinejoin="round" />
            <path d={ROUTE} fill="none" className="stroke-bloom/55" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 9" />

            {NEIGHBOURS.map((n) => (
              <text
                key={n.label}
                x={n.x}
                y={n.y}
                textAnchor="middle"
                className="fill-ink/35 font-sans text-[15px] tracking-[0.2em] uppercase"
              >
                {n.label}
              </text>
            ))}

            <text x={lake.x} y={lake.y} className="fill-ink/60 font-sans text-[15px] tracking-wide" textAnchor="middle">
              {lake.label}
            </text>

            <Compass />

            {pins.map((pin) => (
              <g key={pin.label} transform={`translate(${pin.x}, ${pin.y})`}>
                <circle r="8" className="fill-ink" />
                <circle r="14" className="fill-none stroke-ink/50" strokeWidth="2" />
                <text y="-24" className="fill-ink font-display text-[22px]" textAnchor="middle">
                  {pin.label}
                </text>
                <text y="58" className="fill-ink/55 font-sans text-[14px] tracking-[0.1em] uppercase" textAnchor="middle">
                  {pin.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </Reveal>

      <Reveal
        delay={400}
        immediate
        className="mx-auto mt-14 flex max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-[13px] text-ink/60 md:px-8"
      >
        <span className="inline-flex items-center gap-2">
          <PinIcon className="h-4 w-4 text-ink" />
          Farm &amp; restaurant
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-[3px] w-5 rounded-full bg-forest/70" />
          Mekong &amp; Tonle Sap rivers
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-full border border-bloom bg-bloom/75" />
          Kampong Chhnang province
        </span>
      </Reveal>
    </section>
  );
}
