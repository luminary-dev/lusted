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
    caption: "Came in for a box of screws. Leaving with every man in aisle 7 — and none of them remember what they came for.",
    piece: "Silver metallic sheer backless slip dress",
    alt: "Model in a shimmering silver sheer slip dress with a pearl necklace, on a rolling ladder in a hardware store aisle",
  },
  {
    slug: "baggage-claim",
    title: "Baggage Claim",
    place: "The airport carousel, arrivals",
    caption: "Landed first class. Left her luggage going round on the carousel and every jaw in arrivals on the floor. Nothing to declare.",
    piece: "Lake-blue tassel bandeau, slit skirt and arm drapes",
    alt: "Model in a lake-blue bandeau with gold tassels and a sheer double-slit skirt, sitting on an airport baggage carousel",
  },
  {
    slug: "overdue",
    title: "Overdue",
    place: "The library stacks, after closing",
    caption: "Shhh. Everything she’s wearing is one big hole in the plot. Late fees apply.",
    piece: "Black halter mesh bodystocking with an O-ring and open front",
    alt: "Model in a black sheer mesh halter bodystocking with a silver ring and deep cut-outs, on a ladder between library bookshelves",
  },
  {
    slug: "strike",
    title: "Strike",
    place: "Lane 9, the bowling alley",
    caption: "Ten pins down. Every head in the alley turned. She never even took off her heels.",
    piece: "Rose-red lace bra and thong with gold body chains",
    alt: "Model in a rose-red lace bra and thong with gold chains, holding a bowling ball in a neon bowling alley",
  },
  {
    slug: "single-malt",
    title: "Single Malt",
    place: "The whisky distillery, among the casks",
    caption: "Smoky, neat and far too strong for this early in the tasting. No ice. Barely any skirt.",
    piece: "Sheer mesh halter bra, plaid bow and plaid ruffle micro skirt",
    alt: "Model in a sheer black mesh bra with a red plaid bow and a red plaid ruffle skirt, sitting on whisky casks in a distillery",
  },
  {
    slug: "spin-cycle",
    title: "Spin Cycle",
    place: "The all-night laundromat",
    caption: "Ninety minutes on hot. She’s the only thing in here that isn’t shrinking.",
    piece: "White printed one-shoulder bodysuit, arm sleeve and thigh-highs",
    alt: "Model in a white printed one-shoulder cut-out bodysuit, a long arm sleeve and matching thigh-high stockings, on a washing machine",
  },
  {
    slug: "spotted",
    title: "Spotted",
    place: "The car showroom floor",
    caption:
      "Polka dots, no back, and a hemline that ends before the warranty does. Every salesman on the floor has spotted her. Not one of them has closed a deal since.",
    piece: "Wine-red polka-dot halter mini dress with an open back",
    alt: "Model in a wine-red polka-dot halter mini dress with a keyhole front and an open back, leaning on a sports car in a showroom",
  },
  {
    slug: "catch-of-the-day",
    title: "Catch of the Day",
    place: "The fish market at dawn",
    caption:
      "Floor-length, backless and split to the hip, at five in the morning on the fish market floor. The starfish are real. So is the bidding war.",
    piece: "Black halter maxi dress with gold starfish ties, open back and slit",
    alt: "Model in a black halter maxi dress with gold starfish ties at the bust, a bare back and a high slit, at a fish market auction at dawn",
  },
  {
    slug: "full-tank",
    title: "Full Tank",
    place: "The petrol station, 2 a.m.",
    caption: "Pump 4, two in the morning, and a pair of shorts with more holes than denim. Fill it all the way up. She’ll wait.",
    piece: "Ultra-low ripped denim micro shorts with lace-up sides",
    alt: "Model in ultra-low ripped grey denim micro shorts with lace-up sides and a tiny denim halter top, at a petrol pump at night",
  },
  {
    slug: "hung-jury",
    title: "Hung Jury",
    place: "Courtroom 3, mid-trial",
    caption: "One shoulder, every colour, and a hemline in contempt of court. The jury has been out for hours. Not one of them wants to leave.",
    piece: "Pastel rainbow-stripe one-shoulder knit dress",
    alt: "Model in a backless, low-cut pastel rainbow-striped one-shoulder knit dress with a thigh slit, sitting on the judge's bench in a wood-panelled courtroom",
  },
  {
    slug: "thin-ice",
    title: "Thin Ice",
    place: "The ice rink, on the Zamboni",
    caption: "Ice blue, slit to the hip on both sides, and nothing at all between her and the cold. The rink has never melted this fast.",
    piece: "Ice-blue metallic cowl-neck halter mini dress with side slits",
    alt: "Model in an ice-blue metallic cowl-neck halter mini dress slit to the hip on both sides, sitting on an ice resurfacing machine at an ice rink",
  },
  {
    slug: "special-delivery",
    title: "Special Delivery",
    place: "The courier depot, Christmas Eve",
    caption:
      "Christmas Eve, the night shift, ten thousand parcels to go. Only one of them came gift-wrapped in red velvet, and nobody is getting any work done.",
    piece: "Red velvet Santa bra and tie-side panties with faux-fur trim and hat",
    alt: "Model in a red velvet triangle bra and tie-side panties trimmed with white faux fur and a Santa hat, on a forklift in a courier warehouse",
  },
  {
    slug: "bad-apple",
    title: "Bad Apple",
    place: "The supermarket produce aisle, closing time",
    caption:
      "One bite of the reddest apple in the store and the whole produce aisle forgot how to stack. Fairy tales never mentioned the skirt was this short.",
    piece: "Royal-blue lace bustier, yellow satin micro skirt and bow stockings",
    alt: "Model in a royal-blue lace bustier laced in red, a yellow satin micro skirt and stockings with red bows, biting an apple in a supermarket produce aisle",
  },
  {
    slug: "off-piste",
    title: "Off Piste",
    place: "The ski lift, minus twelve degrees",
    caption: "Minus twelve, a black run below, and a bikini with more window than top. Every skier on the mountain missed the jump.",
    piece: "White cut-out bandeau bikini with navy trim and tie-side thong",
    alt: "Model in a white cut-out bandeau bikini with navy piping and a tie-side bottom, riding an open chairlift above a snowy ski slope",
  },
  {
    slug: "booked",
    title: "Booked",
    place: "The police station, against the height chart",
    caption:
      "Five foot ten in heels, charged with indecent stripes. She’s entitled to one phone call, and every officer on duty has offered his number.",
    piece: "Black-and-white striped halter bikini with lace-up hipster bottoms",
    alt: "Model in a black-and-white striped halter triangle bikini with lace-up hipster bottoms, posing against a police station height chart",
  },
  {
    slug: "bull-market",
    title: "Bull Market",
    place: "The stock exchange trading floor",
    caption:
      "The opening bell rang, the pom-poms went up, and so did everything else on the floor. Strongest rally of the year, and not one trader was watching the screens.",
    piece: "White CHEER crop top and black-and-white pleated micro skirt",
    alt: "Model in a white crop top printed CHEER and a black-and-white pleated micro skirt, with pom-poms on a stock exchange trading floor",
  },
  {
    slug: "bad-luck",
    title: "Bad Luck",
    place: "The casino, across the roulette table",
    caption: "A black cat crossed the roulette table at midnight and the house hasn’t won a hand since. All on black, darling. Always.",
    piece: "Black tulle tutu skirt, cat ears and bell lace choker",
    alt: "Model in black cat ears, a black lace bell choker, a black bandeau and a short black tulle tutu skirt, lying across a casino roulette table",
  },
  {
    slug: "five-alarm",
    title: "Five-Alarm",
    place: "The fire station, on the engine",
    caption: "Three triangles of red foil and a lot of string, on the back of the engine at shift change. The alarm went off. Nobody moved.",
    piece: "Red metallic foil micro triangle string bikini",
    alt: "Model in a red metallic foil micro triangle string bikini, on the back of a red fire engine in a fire station",
  },
  {
    slug: "inside-job",
    title: "Inside Job",
    place: "The bank vault, after hours",
    caption: "Seven straps between her and the alarm, and every one of them is crossed. The vault was open before the guard finished turning around.",
    piece: "Grey halter bodycon dress with a criss-cross strappy open back",
    alt: "Model in side profile in a semi-sheer grey halter bodycon dress with a criss-cross strapped open back and a side slit to the waist, in a bank vault",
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
