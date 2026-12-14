import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, WhatsApp } from "@/components/icons";
import { img } from "@/lib/cdn";
import { lookMessage, lookPhoto, looks, pieceInline, type Look } from "@/lib/out-of-bounds";
import { whatsappLink } from "@/lib/site";

// How many looks there are, as a word ("twelve"), so the copy follows the list as looks are added.
const NUMBER_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty",
];
const count = NUMBER_WORDS[looks.length] ?? String(looks.length);
const Count = count.charAt(0).toUpperCase() + count.slice(1);

const title = "Out of Bounds — Lusted Sri Lanka";
const description = `Lingerie, swim and after-dark pieces worn where they were never meant to be — a golf green, an airport carousel, a library after closing. ${Count} looks, ${count} wrong places.`;

// A page that sets its own openGraph replaces the layout's whole, the brand card (src/app/opengraph-image.png)
// included, so the card is named again here.
const image = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Lusted Lingerie",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/out-of-bounds" },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Lusted",
    locale: "en_LK",
    url: "/out-of-bounds",
    images: [image],
  },
  twitter: { card: "summary_large_image", images: [image] },
};

// Each look's photo, or — until it is shot — a darkroom frame under the safelight with the place on it.
function LookFrame({ look, index }: { look: Look; index: number }) {
  const photo = lookPhoto(look);
  if (photo)
    return (
      <div className="oob-frame">
        <Image
          src={img(photo)}
          alt={look.alt}
          fill
          quality={90}
          placeholder="blur"
          preload={index === 0}
          loading={index === 0 ? undefined : "lazy"}
          sizes="(min-width: 1320px) 1240px, 94vw"
        />
      </div>
    );
  return (
    <div className="oob-frame oob-developing" role="img" aria-label={`Photo coming soon: ${look.title}`}>
      <span className="oob-developing-place" aria-hidden="true">
        {look.place}
      </span>
      <span className="oob-developing-note" aria-hidden="true">
        Still developing
      </span>
    </div>
  );
}

// The page: the opener, then the looks — each a wide 16:9 photo with the place, the title, the caption and the piece
// under it — and a last word asking for somewhere worse.
export default function OutOfBoundsPage() {
  return (
    <main className="oob">
      <header className="oob-head container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Out of Bounds</span>
        </nav>
        <p className="eyebrow">Out of Bounds</p>
        <h1 className="h1">
          Lingerie, in places it was <em>never meant to be.</em>
        </h1>
        <p className="lede">
          Lingerie was made for bedrooms. We took it everywhere else. {Count} pieces, {count} places they were never supposed to be, and {count}{" "}
          goddesses who didn’t care who was watching.
        </p>
        <p className="oob-sign">Stare as long as you like. Everyone else already is.</p>
      </header>

      <ol className="oob-looks container">
        {looks.map((look, i) => (
          <li key={look.slug} id={look.slug} className="oob-look">
            <LookFrame look={look} index={i} />
            <div className="oob-copy">
              <div className="oob-copy-head">
                <p className="oob-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="oob-place">{look.place}</p>
                <h2 className="h2 oob-title">{look.title}</h2>
              </div>
              <div className="oob-copy-body">
                <p className="oob-caption">{look.caption}</p>
                <p className="oob-piece">
                  <span>She’s wearing</span> {look.piece}
                </p>
                <a
                  className="btn btn-light"
                  data-wa-source="out-of-bounds"
                  href={whatsappLink(lookMessage(look))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ask for the ${pieceInline(look)} on WhatsApp`}
                >
                  <WhatsApp /> I want it <ArrowRight className="arrow" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="oob-end container" aria-labelledby="oob-end-title">
        <h2 id="oob-end-title" className="h2">
          Somewhere <em>worse</em> in mind?
        </h2>
        <p className="lede">Tell us where you’d wear it — the wronger the better. The best ideas get shot next.</p>
        <a
          className="btn btn-light"
          data-wa-source="out-of-bounds"
          href={whatsappLink("Hi Lusted! I have a place for Out of Bounds:")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsApp /> Suggest a place <ArrowRight className="arrow" />
        </a>
      </section>
    </main>
  );
}
