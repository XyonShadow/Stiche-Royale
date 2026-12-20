// Journal posts. Replace this placeholder writing with your own stories,
// or add new objects to the array. The newest post goes first.

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  readMinutes: number;
  image: string;
  imageAlt: string;
  body: string[];
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const journalPosts: JournalPost[] = [
  {
    slug: "dressing-for-the-harmattan",
    title: "Dressing for the harmattan: layering that actually works",
    excerpt: "Cool mornings, dry afternoons and dusty air. Here's how to build outfits that adapt through the day.",
    category: "Style notes",
    date: "2026-12-12",
    readMinutes: 4,
    image: img("photo-1618886614638-80e3c103d31a"),
    imageAlt: "A tailored overcoat in soft light",
    body: [
      "Harmattan season asks a lot of a wardrobe. Mornings are cool, afternoons are warm, and the dry air calls for fabrics that breathe without feeling thin.",
      "Start with a fine-gauge knit or a crisp cotton shirt as your base. These sit comfortably against the skin and work whether you keep the layers on or take them off.",
      "Add one structured outer layer, such as an overcoat or a tailored blazer. It gives your outfit shape and handles the early-morning chill, then comes off easily when the day warms up.",
      "Keep colours cohesive. When your layers sit in the same tonal family, every combination looks intentional, and you can mix and match without thinking.",
      "Finally, think about care. Dusty weather is hard on fabric, so brush wool and tailoring regularly and let pieces rest between wears.",
    ],
  },
  {
    slug: "choosing-a-suit-for-your-body",
    title: "How to choose a suit that fits your frame",
    excerpt: "Fit matters more than price. A few simple checks will tell you whether a suit is right before you buy.",
    category: "Tailoring",
    date: "2026-11-28",
    readMinutes: 5,
    image: img("photo-1617137968427-85924c800a22"),
    imageAlt: "A tailored two-piece suit",
    body: [
      "A well-fitting suit does more for your presence than any label. These are the checks we make with every client.",
      "Begin with the shoulders. The seam should end where your shoulder ends. If it droops or pulls, no amount of alteration will fully fix it.",
      "Next, the jacket length and sleeve. The jacket should cover your seat, and about a centimetre of shirt cuff should show at the wrist.",
      "Trousers should sit comfortably at the waist without a belt fighting for room, and break softly where they meet the shoe.",
      "If your measurements sit between sizes, or one side of your body differs from the other, a bespoke fitting solves it properly.",
    ],
  },
  {
    slug: "what-to-wear-to-a-wedding",
    title: "What to wear to a wedding: guest edition",
    excerpt: "From aso ebi to black tie, a calm guide to dressing well for the season's celebrations.",
    category: "Occasion",
    date: "2026-11-10",
    readMinutes: 4,
    image: img("photo-1568252542512-9fe8fe9c87bb"),
    imageAlt: "An elegant draped gown",
    body: [
      "Wedding invitations can leave you guessing. Start with the dress code, then the venue, then the time of day.",
      "If the couple has chosen a colour or fabric for guests, treat it as the brief and let the cut and styling reflect you.",
      "For daytime events, lighter fabrics and softer tones feel fresh. Evening celebrations welcome deeper colours, richer textures and a little shine.",
      "Whatever you choose, plan your fitting early. Last-minute alterations are stressful, and a piece made for you will always sit better than one adjusted in a hurry.",
    ],
  },
];

export const getPost = (slug: string) => journalPosts.find((p) => p.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" });
