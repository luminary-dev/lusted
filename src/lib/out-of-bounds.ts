import manifest from "./image-manifest.json";
import type { ImagePath } from "./cdn";

// Out of Bounds (/out-of-bounds): one look per piece, each worn somewhere it has no business being. None of these
// pieces is in the catalogue yet; a shopper who wants one asks on WhatsApp, which also tells the shop what to stock.
// A look's photo is images/out-of-bounds/<slug>.webp: once it is in assets/ and the manifest (scripts/images.mjs), the
// page shows it; until then the look shows a "still developing" frame. The prompts the photos are made from are in the
// owner's assets folder (assets/out-of-bounds/brief.md, outside git), each written from a real listing of the piece.
export type Look = {
  slug: string;
  title: string;
  /** where she is, as a short line over the title */
  place: string;
  caption: string;
  /** what she's wearing, plainly: it goes in the WhatsApp message too */
  piece: string;
  /** plain alt text for the photo */
  alt: string;
};

export const looks: Look[] = [
  {
    slug: "hole-in-one",
    title: "Hole in One",
    place: "The 18th green, at sunrise",
    caption: "Said “I do” at ten. Playing through by noon. Keep your eye on the ball, gentlemen. She won’t.",
    piece: "White bridal lace bra, tulle tutu skirt and veil",
    alt: "Model in a white lace bra, a short tulle tutu skirt and a veil, holding a golf club on a golf green at sunrise",
  },
  {
    slug: "screw-it",
    title: "Screw It",
    place: "Aisle 7, the hardware store",
    caption: "Came in for a box of screws. Leaving with every man in aisle 7 — and zero tan lines.",
    piece: "Gold foil micro triangle bikini",
    alt: "Model in a gold micro string bikini on a rolling ladder in a hardware store aisle",
  },
  {
    slug: "fill-her-up",
    title: "Fill Her Up",
    place: "A petrol station, 2 am",
    caption: "Premium. Full tank. No receipt. The pump isn’t the only thing running hot tonight.",
    piece: "Black plunging cut-out monokini",
    alt: "Model in a black plunging cut-out monokini leaning on a muscle car at a neon-lit petrol station at night",
  },
  {
    slug: "spin-cycle",
    title: "Spin Cycle",
    place: "The all-night laundromat",
    caption: "Everything she’s wearing is see-through except the bits you came to see. Ninety minutes on hot. She’s not going anywhere.",
    piece: "Blue clear-strap micro bikini",
    alt: "Model in a blue micro bikini on clear straps, sitting on a washing machine in a laundromat",
  },
  {
    slug: "overdue",
    title: "Overdue",
    place: "The library stacks",
    caption: "Shhh. Her zip’s been coming down one chapter at a time. Late fees apply.",
    piece: "Black wet-look zip-front catsuit",
    alt: "Model in a glossy black zip-front catsuit on a ladder between library bookshelves",
  },
  {
    slug: "five-alarm",
    title: "Five-Alarm",
    place: "The fire station",
    caption: "She didn’t come here to put it out.",
    piece: "Black corset bodysuit with garters and stockings",
    alt: "Model in a black corset bodysuit, garters and stockings with a fire helmet, leaning on a red fire engine",
  },
  {
    slug: "priceless",
    title: "Priceless",
    place: "The bank vault",
    caption: "The gold’s real. Everything else is barely there. Look all you like — this vault has cameras.",
    piece: "Black wet-look micro bikini",
    alt: "Model in a glossy black micro bikini sitting on stacked gold bars in a bank vault",
  },
  {
    slug: "any-other-business",
    title: "Any Other Business",
    place: "The boardroom, after hours",
    caption: "The meeting ran late. The robe came off early. Item one on the agenda: you.",
    piece: "White sheer feather-trim robe and satin slip",
    alt: "Model in a sheer white feather-trimmed robe over a satin slip, sitting on a boardroom table at night",
  },
  {
    slug: "hard-hat-area",
    title: "Hard Hat Area",
    place: "The building site, at golden hour",
    caption: "Rhinestones, fishnet, and nothing underneath worth mentioning. Hard hats mandatory. Everything else optional.",
    piece: "Black rhinestone fishnet dress",
    alt: "Model in a sheer black rhinestone fishnet dress and a hard hat, sitting in an excavator bucket at sunset",
  },
  {
    slug: "full-service",
    title: "Full Service",
    place: "The tyre shop",
    caption: "Oil change, tyre rotation, and a maid who never learned to keep her skirt clean. Tip generously.",
    piece: "Black French maid mini dress",
    alt: "Model in a black French maid mini dress with white lace trim, leaning over a car bonnet in a repair garage",
  },
];

/** the look's photo path, once that photo is in the manifest */
export function lookPhoto(look: Look): ImagePath | undefined {
  const path = `images/out-of-bounds/${look.slug}.webp`;
  return path in manifest.images ? (path as ImagePath) : undefined;
}

/** the piece as it reads mid-sentence ("the white bridal lace bra…") */
export const pieceInline = (look: Look) => look.piece.charAt(0).toLowerCase() + look.piece.slice(1);

/** the plain message a shopper sends the shop for a look's piece */
export const lookMessage = (look: Look) => `Hi Lusted! I want the ${pieceInline(look)} from Out of Bounds (${look.title}). Can you get it for me?`;
